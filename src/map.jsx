export default function MappingArray() {
    const nums=[2,5,8,7,3]
    return(
        <ul>
            {nums.map((n, i) => (
                <li key={i}>{n * 3}</li>
            ))}
        </ul>
    )

}