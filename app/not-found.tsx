import Link from "next/link"

const NotFound = () => {
  return (
    <div>
        <h1>Page is not found!</h1>
        <Link href="/">go back to home page</Link>
    </div>
  )
}
export default NotFound