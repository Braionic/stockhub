import { useState, type ChangeEvent } from "react";

const Form = () => {
  const [user, setUser] = useState<{username: string, email: string, rice: boolean, beans: boolean}>({username: "", email: "", rice: false, beans: false});

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const target = e.target;
    const name = target.name;
    const value = target.type === "checkbox"? target.checked: target.value;
setUser((val)=>({...val, [name]: value }))
  }

 
  return (
    <div>
      <form>
        <label>Userame:
          <input type='text' name='username' value={user.username} onChange={handleChange} />
        </label>

        <label>
          email:
          <input type='text' name='email' value={user.email} onChange={handleChange} />
        </label>

        <label>
          hobbies:
          rice: <input type="checkbox" name="rice" checked={user.rice} />  beans: <input type="checkbox" name="beans" checked={user.beans} /> 
        </label>
        <button>Submit</button>
</form>
 <p>{Object.keys(user)}</p>
    </div>
  )
}

export default Form