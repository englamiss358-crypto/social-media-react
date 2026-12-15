import { useState } from "react"
import api from "../../Services/api"

function CommentCard({
  comment,
  postId,
  currentUser,
  refreshComments
}) {

  const [isEditing, setIsEditing] = useState(false)
  const [content, setContent] = useState(comment.content || "")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const isOwner =
    currentUser?._id &&
    currentUser._id === comment.commentCreator?._id

  async function updateComment(e) {
    e.preventDefault()

    setLoading(true)
    setError("")

    const formData = new FormData()

    formData.append("content", content.trim())

    try {

      const { data } = await api.put(
        `/posts/${postId}/comments/${comment._id}`,
        formData
      )

      if (data?.success === false) {
        setError(data.message || "Update failed")
        return
      }

      setIsEditing(false)
      refreshComments()

    } catch (err) {

      setError(
        err.response?.data?.message || "Update failed"
      )

    } finally {
      setLoading(false)
    }
  }

  async function deleteComment() {

    const confirmed = window.confirm(
      "Are you sure you want to delete this comment?"
    )

    if (!confirmed) return

    setLoading(true)
    setError("")

    try {

      const { data } = await api.delete(
        `/posts/${postId}/comments/${comment._id}`
      )

      if (data?.success === false) {
        setError(data.message || "Delete failed")
        return
      }

      refreshComments()

    } catch (err) {

      setError(
        err.response?.data?.message || "Delete failed"
      )

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-light rounded-3 p-3 mb-3">

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      <div className="d-flex align-items-center gap-2 mb-2">

        {comment.commentCreator?.photo && (
          <img
            src={comment.commentCreator.photo}
            alt="Profile"
            width="35"
            height="35"
            className="rounded-circle object-fit-cover"
          />
        )}

        <h6 className="fw-bold mb-0">
          {comment.commentCreator?.name}
        </h6>

        {isOwner && !isEditing && (

          <div className="ms-auto d-flex gap-2">

            <button
              className="btn btn-sm btn-outline-primary"
              disabled={loading}
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>

            <button
              className="btn btn-sm btn-outline-danger"
              onClick={deleteComment}
              disabled={loading}
            >
              Delete
            </button>

          </div>
        )}

      </div>

      {isEditing ? (

        <form onSubmit={updateComment}>

          <input
            type="text"
            className="form-control mb-2"
            value={content}
            disabled={loading}
            onChange={(e) => setContent(e.target.value)}
          />

          <div className="d-flex gap-2 mb-2">

            <button
              type="submit"
              className="btn btn-primary btn-sm"
              disabled={loading || !content.trim()}
            >
              {loading ? "Saving..." : "Save"}
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={loading}
              onClick={() => {
                setContent(comment.content || "")
                setIsEditing(false)
                setError("")
              }}
            >
              Cancel
            </button>

          </div>

        </form>

      ) : (

        <p className="mb-1 text-break" dir="auto">
          {comment.content}
        </p>

      )}

      {comment.image && (
        <img
          src={comment.image}
          alt="Comment"
          className="img-fluid rounded mb-2 d-block"
          style={{ maxHeight: "200px" }}
        />
      )}

      <small className="text-muted">
        {comment.createdAt &&
          new Date(comment.createdAt).toLocaleDateString()}
      </small>

    </div>
  )
}

export default CommentCard