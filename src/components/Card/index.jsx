import styles from "./Card.module.scss"

const Card = () => {

    const textStyle = {
        color: "yellow", 
        textAlign: "center",
        fontSize: "2rem"
    }
    return(
        // <div className={styles.card}>
        <div style={textStyle}>
           <p>America</p>
        </div>
    )
}

export default Card