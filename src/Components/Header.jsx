import logo from "./msic_logo.jpeg"

export const Header = () => {
  return (
    <div>
        <div className="ms-logo">
            <img src={logo} alt="" />
             <p>Meet Solution In Corporation</p>
        </div>
        <div className='contact-info'>
            <p>Contact No:8147273808</p>
            <p>Email:rohitkatagennavar@gmail.com</p>
        </div>
    </div>
  )
}
