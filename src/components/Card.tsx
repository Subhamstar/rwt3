import "../index.css";
interface CardProps{
    name:string;
    id:number;
    type:string;
    avatar:string;
}
export default function Card({avatar,name,id,type}:CardProps){
    return(
        <>

        <div className="card">
            <img src={avatar} alt="user Photo" />
            <h2>I am {name}</h2>
            <h3>Search  {id} ☕</h3>
            <h4>{type} 🙏</h4>
        </div>
        </>
    )
}