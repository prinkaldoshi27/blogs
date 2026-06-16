const NewPost = ({newTitle, setNewTitle, newBody, setNewBody, handleSubmit}) => {
  return (
      <main className="NewPost">
          <h2>New Post</h2>
          <form className="newPostForm" onSubmit={handleSubmit}>
              <label htmlFor="postTitle">Title:</label>
              <input
                  id="postTitle"
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
              />
              <label htmlFor="postBody">Post:</label>
              <textarea
                  id="postBody"
                  required
                  value={newBody}
                  onChange={(e) => setNewBody(e.target.value)}
              />
              <button type="submit">Submit</button>
          </form>
      </main>
  )
}
export default NewPost