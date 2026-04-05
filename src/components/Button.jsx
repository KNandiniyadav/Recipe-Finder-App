export default function Button({onClick, text}){
return (
    
        <button type="submit" className="btn" onClick={onClick}>{text}</button>
    
)
}