import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse, faFile, faFolderOpen, faAddressCard } from '@fortawesome/free-solid-svg-icons'

const links = [
  { href: '/', title: 'Home', icon: faHouse },
  { href: '/resume/', title: 'Resume', icon: faFile },
  { href: '/projects/', title: 'Projects', icon: faFolderOpen },
  { href: '/contact/', title: 'Contact', icon: faAddressCard },
]

function Nav() {
  return (
    <>
      {/* Desktop Nav */}
      <nav className="hidden md:flex fixed top-0 left-0 h-screen w-24 flex-col items-center justify-start gap-y-8 pt-8 z-10">
        {links.map(({ href, title, icon }) => (
          <a
            key={href}
            href={href}
            className="text-gray-300 text-2xl hover:text-gray-400 transition-colors cursor-pointer-custom"
            title={title}
            aria-label={title}
          >
            <FontAwesomeIcon icon={icon} />
          </a>
        ))}

        <div style={{ height: '40vh' }} className="w-0.5 bg-gray-200 my-4"></div>

        <div className="-rotate-90 text-gray-300 text-sm font-light">
          {new Date().getFullYear()}
        </div>
      </nav>

      {/* Mobile Floating Nav */}
      <nav className="md:hidden fixed bottom-4 right-4 z-50 bg-white/20 backdrop-blur-sm rounded-2xl shadow-2xl flex flex-col gap-4 px-2 py-3">
        {links.map(({ href, title, icon }) => (
          <a
            key={href}
            href={href}
            className="text-gray-400 text-2xl"
            title={title}
            aria-label={title}
          >
            <FontAwesomeIcon icon={icon} />
          </a>
        ))}
      </nav>
    </>
  )
}

export default Nav
