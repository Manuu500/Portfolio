
import './App.css'
import avatarImage from './assets/images/descarga.jfif'

const user = {
  name: 'Manuel Urbano',
  imageUrl: avatarImage,
  imageSize: 300,
};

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
						<h2 className="pres-font">Hi, I'm Manuel</h2>
						<div style={{marginTop: '24px'}}>Full-Stack Developer | Software Developer</div>
						<div className='button'>
							<button className='button-item'>About me</button>
							<button className='button-item'>View my work</button>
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
				{/* <h2>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugiat exercitationem harum ipsum id ad facilis vel ducimus officia ab itaque nihil quas consectetur porro, eveniet quasi sunt hic commodi beatae.</h2> */}
			</section>
		</main>
    </>
  )
}

export default App
