
import { Fragment, useEffect, useState } from 'react'
import './App.css'
import avatarImage from './assets/images/descarga.jfif'
import resumePdf from './assets/curriculum.pdf'
import englishText from './locales/en.json'
import spanishText from './locales/es.json'

function App() {
  const [language, setLanguage] = useState('en')
  const text = language === 'en' ? englishText : spanishText

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return (
    <>
		<main id="top" className="content">
			<header className="header">
				{/* <a className="item" href="#about">{text.navigation.about}</a>
				<a className="item" href="#work">{text.navigation.projects}</a> */}
				<a className="item-contact" href="#contact">{text.navigation.contact}</a>
				<button
					type="button"
					className="language-toggle"
					onClick={() => setLanguage((current) => current === 'en' ? 'es' : 'en')}
					aria-label={text.languageSwitcher.ariaLabel}
				>
					{text.languageSwitcher.label}
				</button>
			</header>
			<section className="presentation">
				<div className='pres_content'>
					<div className='pres-item'>
						<h2 className="title-font">{text.hero.greeting}</h2>
						<div style={{marginTop: '24px'}}>{text.profile.role}</div>
						<div className='button'>
							<button
								className="button-item"
								onClick={() =>
									document.getElementById('about')?.scrollIntoView({
										behavior: 'smooth',
										block: 'start',
								})
								}
							>
								{text.hero.aboutButton}
							</button>
							<button
								className="button-item"
								onClick={() =>
									document.getElementById('work')?.scrollIntoView({
										behavior: 'smooth',
										block: 'start',
								})
								}
							>
								{text.hero.workButton}
							</button>
						</div>
					</div>
					<div className='pres-item'>
						<img
							className="avatar"
							src={avatarImage}
							alt={text.profile.portraitAlt}
						/>
					</div>
				</div>
			</section>
			<section id="about" className="about">
				<div className="about-heading">
					<h2 className='title-font'>{text.about.title}</h2>
					<a
						className="resume-link"
						href={resumePdf}
						target="_blank"
						rel="noopener noreferrer"
					>
						{text.about.resumeLink}
					</a>
				</div>
					<div className="about-text">
						<p className="about-text-item">
							{text.about.content.map((segment, index) => (
								segment.highlight
									? <strong className="about-highlight" key={index}>{segment.text}</strong>
									: <Fragment key={index}>{segment.text}</Fragment>
							))}
						</p>
					</div>
			</section>
			<section id="work" className="work">
				<h2 className='title-font'>{text.projects.title}</h2>
				<div className="work-list">
					{text.projects.items.map((project) => (
						<div className="work-title" key={project.name}>
							<div className="work-project-heading">
								<div className="work-name">{project.name}</div>
								<a
									className="github-project-link"
									href={project.githubUrl}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={text.projects.githubLinkLabel.replace('{project}', project.name)}
								>
									<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
										<path
											fill="currentColor"
											d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.418-1.305.762-1.605-2.665-.3-5.467-1.334-5.467-5.93 0-1.31.469-2.38 1.235-3.22-.123-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.29-1.552 3.296-1.23 3.296-1.23.653 1.653.242 2.873.12 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.807 5.625-5.48 5.92.43.37.823 1.102.823 2.222 0 1.604-.015 2.896-.015 3.286 0 .319.216.694.825.576C20.565 22.09 24 17.593 24 12.297c0-6.627-5.373-12-12-12"
										/>
									</svg>
								</a>
							</div>
							<p style={{fontSize: "17px"}} className="work-description">{project.description}</p>
						</div>
					))}
				</div>
			</section>
			<section id="contact" className='contact'>
				<h2 style={{paddingTop: '180px'}} className='title-font'>{text.contact.title}</h2>
				<div>
					<h3 style={{paddingTop: '12px'}}>{text.contact.emailLabel}</h3>
					<a className="contact-link" href="mailto:manuelurbano157@gmail.com">
						manuelurbano157@gmail.com
					</a>
				</div>
				<div>
					<h3 style={{paddingTop: '12px'}}>{text.contact.linkedinLabel}</h3>
					<a
						className="contact-link"
						href="https://www.linkedin.com/in/manuel-ruiz-urbano-40a9242b3/"
						target="_blank"
						rel="noopener noreferrer"
						aria-label={text.contact.linkedinAriaLabel}
					>
						{text.contact.linkedinLink}
					</a>
				</div>
			</section>
		</main>
		<footer className="footer">
			<div className="footer-content">
				<div className="footer-intro">
					<a className="footer-name" href="#top">{text.profile.name}</a>
					<p>{text.profile.role}</p>
				</div>
				<nav className="footer-links" aria-label={text.footer.navigationLabel}>
					<a href="#about">{text.footer.about}</a>
					<a href="#work">{text.footer.projects}</a>
					<a href="https://www.linkedin.com/in/manuel-ruiz-urbano-40a9242b3/" target="_blank" rel="noopener noreferrer">{text.footer.linkedin}</a>
				</nav>
			</div>
			<div className="footer-bottom">
				<span>{text.footer.copyright.replace('{year}', String(new Date().getFullYear()))}</span>
				<a href="#top">{text.footer.backToTop}</a>
			</div>
		</footer>
    </>
  )
}

export default App
