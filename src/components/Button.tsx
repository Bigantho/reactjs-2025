
type ButtonProps = {
    onclick: () => void, // void is used to those function that dont return a value
    label: string,
}

const Button = ({onclick, label}: ButtonProps) => {
    return <button onClick={onclick}>{label}</button>
}


export default Button