import { useState } from "react"
import api from "../../Services/api"

function EditPost({ post, refreshPosts, setIsEditing }) {

  const [body, setBody] = useState(post.body || "")
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleUpdate(e) {
    e.preventDefault()

    setLoading(true)
    setError("")

    const formData = new FormData()

    formData.append("body", body.trim())

    if (image) {
      formData.append("image", image)
    }

    try {

      const { data } = await api.put(
        `/posts/${post._id}`,
        formData
      )

      if (data.success) {

        refreshPosts()
        setIsEditing(false)

      } else {
        setError(data.message || "Update failed")
      }

    } catch (err) {

      setError(
        err.response?.data?.message || "Something went wrong"
      )

    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleUpdate}>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      <textarea
        className="form-control mb-3"
        rows="3"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Edit your post"
        disabled={loading}
      />

      <input
        type="file"
        accept="image/*"
        className="form-control mb-3"
        disabled={loading}
        onChange={(e) => setImage(e.target.files[0] ?? null)}
      />

      <div className="d-flex gap-2 mb-3">

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading || (!body.trim() && !image && !post.image)}
        >
          {loading ? "Saving..." : "Save"}
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          disabled={loading}
          onClick={() => setIsEditing(false)}
        >
          Cancel
        </button>

      </div>

    </form>
  )
}

export default EditPost