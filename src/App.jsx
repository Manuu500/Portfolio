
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
		<main className="content">
			<header className="header">
				<div className="item">Sobre mí</div>
				<div className="item">Proyectos</div>
				<div className="item">Contacto</div>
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
									document.getElementById('about')?.scrollIntoView({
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
						<div>- Minishell</div>
					</div>
					<div className="work-title">
						<div>- Museo Arte Pictórico</div>
					</div>
					<div className="work-title">
						<div>- Ristorante Luna Dellarosa</div>
					</div>
				</div>
			</section>
		</main>
    </>
  )
}

export default App
