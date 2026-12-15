import { useState } from "react"
import EditPost from "../EditPost/EditPost"
import api from "../../Services/api"
import { Link } from "react-router-dom"

function PostCard({ post, currentUser, refreshPosts }) {

  const [isEditing, setIsEditing] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
const [error, setError] = useState("")

  const isOwner =
    currentUser?._id && currentUser._id === post.user?._id
    async function deletePost() {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this post?"
  )

  if (!confirmDelete) {
    return
  }

  setIsDeleting(true)
  setError("")

  try {

    const { data } = await api.delete(
      `/posts/${post._id}`
    )

    if (data?.success === false) {
      setError(data.message || "Delete failed")
      return
    }

    refreshPosts()

  } catch (err) {

    setError(
      err.response?.data?.message || "Something went wrong"
    )

  } finally {
    setIsDeleting(false)
  }
}

  return (
    <div className="bg-white rounded-3 shadow-sm mb-4 p-3">
      {error && (
  <div className="alert alert-danger">
    {error}
  </div>
)}

      <div className="d-flex align-items-center gap-3 mb-3">

        {post.user?.photo && (
          <img
            src={post.user.photo}
            alt="Profile"
            className="rounded-circle object-fit-cover"
            width="50"
            height="50"
          />
        )}

        <div>

          <h6 className="mb-1 fw-bold">
            {post.user?.name}
          </h6>

          <small className="text-muted">
            {post.createdAt &&
              new Date(post.createdAt).toLocaleDateString()}
          </small>

        </div>

        {isOwner && !isEditing && (

          <div className="ms-auto d-flex gap-2">

            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>

            <button
              className="btn btn-outline-danger btn-sm"
              disabled={isDeleting}
              onClick={deletePost}
            >
              Delete
            </button>

          </div>

        )}

      </div>

      {isEditing ? (

        <EditPost
          post={post}
          refreshPosts={refreshPosts}
          setIsEditing={setIsEditing}
        />

      ) : (

        <>
          {post.body && (
            <p className="mb-3 text-break" dir="auto">
              {post.body}
            </p>
          )}
          <Link to={`/posts/${post._id}`} className="text-decoration-none">
            View Details
          </Link>

          {post.image && (
            <img
              src={post.image}
              alt="Post"
              className="w-100 rounded-3 mb-3"
              loading="lazy"
            />
          )}
        </>

      )}

      <div className="border-top pt-3 text-muted">

        <span>
          {post.commentsCount ?? post.comments?.length ?? 0} Comments
        </span>

      </div>

    </div>
  )
}

export default PostCard