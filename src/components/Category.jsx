import { NavLink } from 'react-router';


const Category = ({item}) => {
  
    
        
  return (
    <div className=' w-10/12  '>
         <NavLink to={`/categoryNews/${item.id}`} className=' category_link  px-2 py-2 w-full block text-center hover:bg-[rgb(219,215,215)]'>
          {item.name}</NavLink>
    </div>
  )
}

export default Category