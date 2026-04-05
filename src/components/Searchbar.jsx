import Input from './Input';
import Button from '../components/Button';
export function Searchbar({value, onChange}){
    
    return (
        <div className="search-container">
            <Input type="text" value={value} placeholder="Search for a Recipe here" onChange={e => onChange(e.target.value)}/>
            <Button text="Search"/>
        </div>
    )
}