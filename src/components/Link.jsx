import { useRouter } from '../context/RouterContext'

/**
 * Client-side Link for in-app navigation.
 * Renders an <a> but intercepts clicks and uses RouterContext's navigate() so
 * navigation happens without a full page reload (SPA-style).
 * Compatible with MUI's Button etc. via component={Link} to="/some-path".
 */
export function Link({ to, href, children, ...props }) {
  const { navigate } = useRouter()
  // Prefer `to` (React Router–style), then `href`, else fallback to '#'
  const path = to ?? href ?? '#'

  return (
    <a
      href={path}
      {...props}
      onClick={(e) => {
        e.preventDefault()
        navigate(path)
      }}
    >
      {children}
    </a>
  )
}
