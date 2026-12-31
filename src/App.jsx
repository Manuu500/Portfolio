
import { useEffect, useState } from 'react'
import './App.css'
import avatarImage from './assets/images/descarga.jfif'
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
				<h2 className='title-font'>{text.about.title}</h2>
					<div className="about-text">
						<p className="about-text-item">{text.about.content}</p>
					</div>
			</section>
			<section id="work" className="work">
				<h2 className='title-font'>{text.projects.title}</h2>
				<div className="work-list">
					{text.projects.items.map((project) => (
						<div className="work-title" key={project.name}>
							<div className="work-name">{project.name}</div>
							<p className="work-description">{project.description}</p>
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
