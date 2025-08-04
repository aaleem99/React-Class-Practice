import BlogCard from "./BlogCard"
import { blogData } from "../appData/blog"
  
  const BlogList = () => {
    return (
      <div>
        {blogData.map((blog) => (
          <BlogCard
          key={blog.title}
          title={blog.title}
          shortDescription={blog.shortDescription}
          />
        ))}
      </div>
    )
  }
  
  export default BlogList