interface BlogProps {
    title: string
    shortDescription: string
    cover?: string
  }
  
  const BlogCard: React.FC<BlogProps> = ({ title, shortDescription, cover }) => {
    return (
      <div key={title}>
        <h3>{title}</h3>
        <p>{shortDescription}</p>
      </div>
    )
  }
  
  export default BlogCard