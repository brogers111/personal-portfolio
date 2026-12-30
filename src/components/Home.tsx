import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowUpRightFromSquare, faDownload } from '@fortawesome/free-solid-svg-icons'
import headshot from "../assets/Headshot.webp";
import BulletItem from './BulletItem';

const expertise = [
  "Organic Growth & SEO Strategy",
  "AEO / GEO (AI Search Visibility)",
  "Full-Funnel Demand Generation",
  "Team Leadership & Budget Ownership",
  "AI-Driven Marketing Automation",
  "Brand, Content & Tone of Voice",
  "Full-Stack Software Engineering",
];

const stats = [
  { value: "8+", label: "years in marketing & growth" },
  { value: "8", label: "brands owned in organic strategy" },
  { value: "6", label: "person team led" },
  { value: "+245%", label: "rankings after Rentler.com relaunch" },
  { value: "1", label: "founder exit to private equity" },
];

const tagline = (
  <>
    Marketing & organic growth leader with <span className="text-gray-600">8+ years</span> of experience across SEO, AEO/GEO, demand generation, and founder-led growth.
  </>
);

const externalLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/brandonerogers/", aria: "Visit my LinkedIn profile" },
  { label: "GitHub", href: "https://github.com/brogers111", aria: "Visit my GitHub profile" },
];

function Home() {

  return (
    <>
      {/* Desktop Home */}
      <section className="hidden md:flex">
        <div>
          <h1 className="mt-28 ml-60 font-bluffolk text-8xl text-gray-300">HEY, I'M<br/><span className="ml-10 text-gray-600">BRANDON.</span></h1>
          <h2 className="mt-20 ml-24 font-dongle text-4xl text-gray-800">My Expertise:</h2>
          <ul className="list-disc ml-32">
            {expertise.map(item => <BulletItem key={item}>{item}</BulletItem>)}
          </ul>
        </div>
        <div>
          <div className="absolute right-10 top-5 flex gap-6">
            <a
              href="/brandon-rogers-resume.pdf"
              target="_blank"
              rel='noopener noreferrer'
              aria-label="Download my resume (PDF)"
              className="font-dongle text-2xl text-gray-400 cursor-pointer-custom inline-flex items-baseline gap-1"
            >
              Resume
              <FontAwesomeIcon className='size-[0.6rem]' icon={faDownload} />
            </a>
            {externalLinks.map(({ label, href, aria }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel='noopener noreferrer'
                aria-label={aria}
                className="font-dongle text-2xl text-gray-400 cursor-pointer-custom inline-flex items-baseline gap-1"
              >
                {label}
                <FontAwesomeIcon className='size-[0.6rem]' icon={faArrowUpRightFromSquare} />
              </a>
            ))}
          </div>
          <img src={headshot} alt="Brandon Rogers headshot" className="mt-56 ml-20 w-[400px] h-[400px] rounded-3xl" />
          <p className="mt-4 ml-20 max-w-[400px] font-dongle text-xl leading-none text-gray-400">{tagline}</p>
        </div>
      </section>

      {/* Desktop Proof Points */}
      <section className="hidden md:flex flex-wrap justify-between gap-x-10 gap-y-6 ml-24 mr-10 mt-20 pb-20 pt-10 border-t-2 border-gray-200">
        {stats.map(({ value, label }) => (
          <div key={label}>
            <p className="font-bluffolk text-5xl text-gray-600 leading-none">{value}</p>
            <p className="font-dongle text-2xl text-gray-400 leading-none pt-2">{label}</p>
          </div>
        ))}
      </section>

    {/* Mobile Home */}
    <section className='md:hidden pb-10'>
      <div className='flex gap-6 py-4 justify-center'>
        <a
          href="/brandon-rogers-resume.pdf"
          target="_blank"
          rel='noopener noreferrer'
          aria-label="Download my resume (PDF)"
          className="font-dongle text-xl text-gray-400 inline-flex items-baseline gap-1"
        >
          Resume
          <FontAwesomeIcon className='size-[0.6rem]' icon={faDownload} />
        </a>
        {externalLinks.map(({ label, href, aria }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel='noopener noreferrer'
            aria-label={aria}
            className="font-dongle text-xl text-gray-400 inline-flex items-baseline gap-1"
          >
            {label}
            <FontAwesomeIcon className='size-[0.6rem]' icon={faArrowUpRightFromSquare} />
          </a>
        ))}
      </div>

      <div>
        <h1 className="pt-4 px-6 font-dongle text-3xl text-gray-300">HEY, I'M<br/><span className="font-bluffolk text-6xl text-gray-600">BRANDON</span></h1>
        <div className='rounded-2xl overflow-hidden mx-12 mt-4'>
          <img src={headshot} alt="Brandon Rogers headshot" />
        </div>
        <p className="px-10 py-4 font-dongle text-center text-2xl text-gray-400 leading-none">{tagline}</p>

        <div className='grid grid-cols-2 gap-x-4 gap-y-4 mx-10 py-4 border-y-2 border-gray-200'>
          {stats.map(({ value, label }) => (
            <div key={label}>
              <p className="font-bluffolk text-3xl text-gray-600 leading-none">{value}</p>
              <p className="font-dongle text-xl text-gray-400 leading-none pt-1">{label}</p>
            </div>
          ))}
        </div>

        <h2 className="pt-6 pl-10 font-dongle text-3xl text-gray-800">My Expertise:</h2>
        <ul className="list-disc pl-10">
          {expertise.map(item => <BulletItem key={item}>{item}</BulletItem>)}
        </ul>
      </div>
    </section>
    </>
  )
}

export default Home
