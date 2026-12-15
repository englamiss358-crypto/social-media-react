import { useState } from "react"
import api from "../../Services/api"

function CreatPost({ refreshPosts }) {

  const [body, setBody] = useState("")
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  async function handleSubmit(e) {
    e.preventDefault()

    const form = e.currentTarget

    setLoading(true)
    setError("")
    setSuccess("")

    const formData = new FormData()

    if (body.trim()) {
      formData.append("body", body.trim())
    }

    if (image) {
      formData.append("image", image)
    }

    try {
      const { data } = await api.post("/posts", formData)

      if (data.success) {

        setBody("")
        setImage(null)
        form.reset()

        setSuccess("Post created successfully")

        refreshPosts()

      } else {
        setError(data.message || "Failed to create post")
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
    <div className="bg-white rounded-3 shadow-sm p-3 mb-4">

      <h5 className="mb-3">Create Post</h5>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {success && (
        <div className="alert alert-success">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit}>

        <textarea
          className="form-control mb-3"
          placeholder="What's on your mind?"
          rows="3"
          value={body}
          disabled={loading}
          onChange={(e) => setBody(e.target.value)}
        />

        <input
          type="file"
          accept="image/*"
          className="form-control mb-3"
          disabled={loading}
          onChange={(e) => setImage(e.target.files[0] ?? null)}
        />

        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={loading || (!body.trim() && !image)}
        >
          {loading ? "Posting..." : "Post"}
        </button>

      </form>

    </div>
  )
}

export default CreatPost