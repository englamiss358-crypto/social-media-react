import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import Navbar from "../../component/Navbar/Navbar"
import PostCard from "../../component/PostCard/PostCard"
import api from "../../Services/api"
import CreateComment from "../../component/CreateComment/CreateComment"
import CommentCard from "../../component/CommentCard/CommentCard"
function PostDetails() {

  const { id } = useParams()

  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [refresh, setRefresh] = useState(0)
  const [currentUser, setCurrentUser] = useState(null)
  useEffect(() => {

  async function getProfile() {

    try {

      const { data } = await api.get("/users/profile-data")

      setCurrentUser(data.data.user)

    } catch (err) {

      console.log(err.response?.data?.message)

    }
  }

  getProfile()

}, [])

  useEffect(() => {

    let active = true

    async function getPostDetails() {

      try {

        const postResponse = await api.get(`/posts/${id}`)

        const commentsResponse = await api.get(
          `/posts/${id}/comments?page=1&limit=10`
        )

        console.log("Post:", postResponse.data)
        console.log("Comments:", commentsResponse.data)

        if (active) {

          const postData = postResponse.data.data?.post
          const commentsData = commentsResponse.data.data?.comments

          if (!postData || !Array.isArray(commentsData)) {
            setError("Unexpected response from server")
            return
          }

          setPost(postData)
          setComments(commentsData)

        }

      } catch (err) {

        if (active) {
          setError(
            err.response?.data?.message || "Something went wrong"
          )
        }

      } finally {

        if (active) {
          setLoading(false)
        }
      }
    }

    getPostDetails()

    return () => {
      active = false
    }

  }, [id, refresh])

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <div className="row justify-content-center">

          <div className="col-md-8 col-lg-6">

            <h4 className="mb-3">Post Details</h4>

            {loading && (
              <div className="text-center">
                <div className="spinner-border text-primary">
                </div>
              </div>
            )}

            {error && (
              <div className="alert alert-danger">
                {error}
              </div>
            )}

            {!loading && !error && post && (
              <>
                <PostCard post={post} />
                <CreateComment postId={id} refreshComments={() => setRefresh(prev => prev + 1)} />

                <div className="bg-white p-3 rounded-3 shadow-sm mb-4">

                  <h5 className="mb-3">Comments</h5>

                  {comments.length === 0 && (
                    <p className="text-muted">
                      No comments yet
                    </p>
                  )}

                  {comments.map((comment) => (

                    <CommentCard
                      key={comment._id}
                      comment={comment}
                      postId={id}
                      currentUser={currentUser}
                      refreshComments={() => setRefresh(prev => prev + 1)}
                    />

                  ))}

                </div>
              </>
            )}

          </div>

        </div>

      </div>
    </>
  )
}

export default PostDetails