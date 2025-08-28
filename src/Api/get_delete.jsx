import { useEffect, useState } from "react"
import axios from "axios";
import "../index.css"

const Get_delete=()=>{

    const[loading,setLoading]=useState(true);
       const[users,setuser]=useState([]);
        const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
       const Fethcusers=async()=>{

        const response= await axios.get("https://jsonplaceholder.typicode.com/users");
        setuser(response.data);
        setLoading(false);
       }
       const Delete=async(id)=>{
            await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
          setuser(users.filter((u)=>u.id !==id));
       }

      
 const addUser = async (e) => {
    e.preventDefault();
    const newUser = {
      username,
      email,
      address: { city }
    };

    const response = await axios.post(
      "https://jsonplaceholder.typicode.com/users",
      newUser
    );

    // Add new user to UI
    setuser([...users, response.data]);

    // Clear inputs
    setUsername("");
    setEmail("");
    setCity("");
  };

useEffect(()=>{
    Fethcusers();
},[])

if (loading) return <p>Loading...</p>;

return(
    <>

     <h1>Axios Data</h1>
       {/* Form to add user */}
      <form onSubmit={addUser} className="user-form">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          required
        />
        <button type="submit">Add User</button>
      </form>
     <table>
       <thead>
         <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Address</th>
               <th>Delete</th>
               </tr>
            </thead>
            <tbody>

          
                {users.map((user)=>(
                    <tr key={user.id}>
                      <td>{user.id}</td>
                        <td>{user.username}</td>
                          <td>{user.email}</td>
                            <td>{user.address.city}</td>
                              <td><button onClick={()=>Delete(user.id)}>Delete</button></td>
                    </tr>
                ))}
            </tbody>
     </table>

    </>
)
}

export default Get_delete;