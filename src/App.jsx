
import './App.css'
import avatarImage from './assets/images/descarga.jfif'

const user = {
  name: 'Manuel Urbano',
  imageUrl: avatarImage,
  imageSize: 300,
};

const aboutText = {
	content: `Soy desarrollador de software con formación en Desarrollo de Aplicaciones Web (DAW) y Campus 42. Me interesa el desarrollo web y la creación de soluciones de software, combinando diseño, funcionalidad y programación.
			Cuento con conocimientos de desarrollo frontend y backend, así como de programación en C, estructuras de datos y resolución de problemas. Me gusta aprender nuevas tecnologías, afrontar retos técnicos y desarrollar proyectos que me permitan seguir creciendo profesionalmente.`,
}

function App() {
  return (
    <>
		<main id="top" className="content">
			<header className="header">
				<div className="item">About me</div>
				<div className="item">Projects</div>
				<div className="item-contact">Contact</div>
			</header>
			<section className="presentation">
				<div className='pres_content'>
					<div className='pres-item'>
						<h2 className="title-font">Hi, I'm Manuel</h2>
						<div style={{marginTop: '24px'}}>Full-Stack Developer | Software Developer</div>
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
								About me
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
								View my work
							</button>
						</div>
					</div>
					<div className='pres-item'>
						<img
							className="avatar"
							src={user.imageUrl}
							alt={'Foto de ' + user.name}
							style={{
								width: user.imageSize,
								height: user.imageSize
							}}
						/>
					</div>
				</div>
			</section>
			<section id="about" className="about">
				<h2 className='title-font'>About me</h2>
					<div className="about-text">
						<p className="about-text-item">{aboutText.content}</p>
					</div>
			</section>
			<section id="work" className="work">
				<h2 className='title-font'>My projects</h2>
				<div className="work-list">
					<div className="work-title">
						<div className="work-name">Minishell</div>
						<p className="work-description">
							Minishell es una shell Unix desarrollada íntegramente en C como parte del programa de Campus 42, inspirada en el funcionamiento de Bash. Implementa ejecución de comandos, tuberías (pipes), redirecciones, variables de entorno, comandos integrados y gestión de señales y procesos.
						</p>
					</div>
					<div className="work-title">
						<div className="work-name">Museo Arte Pictórico</div>
						<p className="work-description">
							Museo Arte Pictórico es una aplicación web desarrollada con PHP y Laravel que permite gestionar un museo de arte, incluyendo su catálogo de obras, exposiciones y usuarios. Incorpora funcionalidades de gestión y compra de entradas, con una interfaz desarrollada mediante Bootstrap.
						</p>
					</div>
					<div className="work-title">
						<div className="work-name">Restaurante LunaDellarosa</div>
						<p className="work-description">
							una Dellarosa es una aplicación web desarrollada con PHP y Laravel, utilizando Bootstrap para la interfaz, centrada en la presencia digital de un restaurante italiano. El proyecto integra el desarrollo frontend y backend para ofrecer una experiencia web funcional y visualmente atractiva.
						</p>
					</div>
				</div>
			</section>
			<section id="contact" className='contact'>
				<h2 style={{paddingTop: '180px'}} className='title-font'>CONTACTO</h2>
				<div>
					<h3 style={{paddingTop: '12px'}}>Correo:</h3>
					<a className="contact-link" href="mailto:manuelurbano157@gmail.com">
						manuelurbano157@gmail.com
					</a>
				</div>
				<div>
					<h3 style={{paddingTop: '12px'}}>Linkedin:</h3>
					<a
						className="contact-link"
						href="https://www.linkedin.com/in/manuel-ruiz-urbano-40a9242b3/"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="Ver el perfil de Manuel Urbano en LinkedIn (se abre en una pestaña nueva)"
					>
						Ver perfil en LinkedIn ↗
					</a>
				</div>
			</section>
		</main>
		<footer className="footer">
			<div className="footer-content">
				<div className="footer-intro">
					<a className="footer-name" href="#top">Manuel Urbano</a>
					<p>Full-Stack Developer | Software Developer</p>
				</div>
				<nav className="footer-links" aria-label="Navegación del pie de página">
					<a href="#about">Sobre mí</a>
					<a href="#work">Proyectos</a>
					<a href="#contact">Contacto</a>
					<a href="https://www.linkedin.com/in/manuel-ruiz-urbano-40a9242b3/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
				</nav>
			</div>
			<div className="footer-bottom">
				<span>© {new Date().getFullYear()} Manuel Urbano</span>
				<a href="#top">Volver arriba ↑</a>
			</div>
		</footer>
    </>
  )
}

export default App
