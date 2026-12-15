import { useState } from "react"
import api from "../../Services/api"

function CreateComment({ postId, refreshComments }) {

  const [content, setContent] = useState("")
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e) {
    e.preventDefault()

    const form = e.currentTarget

    setLoading(true)
    setError("")

    const formData = new FormData()

    if (content.trim()) {
      formData.append("content", content.trim())
    }

    if (image) {
      formData.append("image", image)
    }

    try {

      const { data } = await api.post(
        `/posts/${postId}/comments`,
        formData
      )

      if (data?.success === false) {
        setError(data.message || "Failed to add comment")
        return
      }

      setContent("")
      setImage(null)
      form.reset()

      refreshComments()

    } catch (err) {

      setError(
        err.response?.data?.message || "Something went wrong"
      )

    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4">

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      <div className="d-flex gap-2 mb-2">

        <input
          type="text"
          className="form-control rounded-pill"
          placeholder="Write a comment..."
          value={content}
          disabled={loading}
          onChange={(e) => setContent(e.target.value)}
        />

        <button
          type="submit"
          className="btn btn-primary rounded-pill px-4"
          disabled={loading || (!content.trim() && !image)}
        >
          {loading ? "Sending..." : "Send"}
        </button>

      </div>

      <input
        type="file"
        accept="image/*"
        className="form-control form-control-sm"
        disabled={loading}
        onChange={(e) => setImage(e.target.files[0] ?? null)}
      />

    </form>
  )
}

export default CreateComment