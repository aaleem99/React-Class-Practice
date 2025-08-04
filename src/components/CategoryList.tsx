const list = ['Vegetable', 'Fruits', 'drinks']
const CategoryList = ()=>{
    return(
        <ul>
            {list.map((item, index)=>(
                <li key={item}>{item}</li>
            ))}
        </ul>
    )
}
export default CategoryList