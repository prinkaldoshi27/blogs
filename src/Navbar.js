import {Link} from 'react-router-dom'
const Navbar = ({search, setSearch}) => {
  return (
    <nav className="Nav">
          <form className="searchForm" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor='search'>Search Blog</label>
              <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder='Search Blog' id='search'>
</input>
        </form>
        <ul>
            <li>
                <Link to="/">Home</Link>
            </li>
            <li>
                <Link to="/posts">New Post</Link>
            </li>
            <li>
                  <Link to="/about">About</Link>
              </li>
          </ul>
      </nav>
  )
}
export default Navbar