import { useEffect, useState } from "react"
import Navbar from "../../component/Navbar/Navbar"
import PostCard from "../../component/PostCard/PostCard"
import CreatPost from "../../component/CreatPost/CreatPost"
import api from "../../Services/api"

function Home() {

  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [refresh, setRefresh] = useState(0)
  const [currentUser, setCurrentUser] = useState(null)

  function refreshPosts() {
    setRefresh((prev) => prev + 1)
  }
  useEffect(() => {

  async function getProfile() {
    try {

      const { data } = await api.get("/users/profile-data")

      setCurrentUser(data.data.user)

      console.log("User ID:", data.data.user?._id)

    } catch (err) {

      console.log(err.response?.data?.message)

    }
  }

  getProfile()

}, [])

  useEffect(() => {

    let active = true

    async function getPosts() {

      try {
        const { data } = await api.get("/posts")

        if (active) {
          setPosts(data.data.posts)
          setError("")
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

    getPosts()

    return () => {
      active = false
    }

  }, [refresh])

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <div className="row justify-content-center">

          <div className="col-md-8 col-lg-6">

            <CreatPost refreshPosts={refreshPosts} />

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

            {!loading && !error && posts.map((post) => (
              <PostCard
  key={post._id}
  post={post}
  currentUser={currentUser}
  refreshPosts={refreshPosts}
/>
            ))}

          </div>

        </div>

      </div>
    </>
  )
}


export default Home