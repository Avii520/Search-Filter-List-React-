import { StrictMode, useEffect, useState } from "react"

function SearchList() {
    const [users, setUsers] = useState([]);
    const [searchitem, setSearchitem] = useState("");

    useEffect(() => {
       
        fetch('https://randomuser.me/api/?results=15')
            .then(response => response.json())
            .then(data => {setUsers(data.results);})
    }, [])

    const filteredUsers = users.filter(user => {
        
        const fullName = `${user.name.first} ${user.name.last}`.toLowerCase();
        return fullName.includes(searchitem.toLowerCase());
    })
    return (
        <div className="list">
            <h1>Search Filter List</h1>
            <input 
                type="text"
                placeholder="Search Name Here🔎"
                onChange={(evnt) => setSearchitem(evnt.target.value)}
            />
            
            <ul>
                {filteredUsers.map((user, index) => (
                    
                    <li key={index}>
                      
                        <img 
                            src={user.picture.thumbnail} 
                            alt={user.name.first} 
                        />
                        <span> {user.name.first} {user.name.last} {" (Phone: "} {user.phone}{")"}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default function Result(){
   return (
     <>
        <SearchList/>
    </>
   );
}