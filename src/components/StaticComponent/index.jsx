const StaticComponent = () => {
    const items = ["Banana", "Apple", "Mango"]

    return (
        <ul>
            {
                items.map((item, index) => (
                    <li key={index}>{item}</li>
                )
                )
            }
        </ul>
    )
}

export default StaticComponent