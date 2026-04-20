"use client"
import { useRouter } from "next/navigation";
import { useState } from "react";

const Create = () => {

    let [name, setName] = useState("");
    let [email, setEmail] = useState("");
    let [address, setAddress] = useState("");
    let [age, setAge] = useState("");

    let router = useRouter();

    function handleSubmit(e) {
        e.preventDefault();
        fetch("/api/products", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                address,
                age
            })
        })
        alert("Student created successfully!")
        // router.push("/")
    }
  return (
    <div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-1/5 mx-auto my-20"> 
          <input className="border border-gray-300 px-4 py-2 rounded-2xl" onChange={(e) => setName(e.target.value)} type="text" placeholder="Name" />
            <input className="border border-gray-300 px-4 py-2 rounded-2xl" onChange={(e) => setEmail(e.target.value)} type="text" placeholder="Email" />
          <input className="border border-gray-300 px-4 py-2 rounded-2xl" onChange={(e) => setAddress(e.target.value)} type="text" placeholder="Address" />
          <input className="border border-gray-300 px-4 py-2 rounded-2xl" onChange={(e) => setAge(e.target.value)} type="number" placeholder="Age" />
          <button className="bg-blue-500 text-white p-2 rounded-2xl" type="submit">Create</button>
        </form>
    </div>
  )
}

export default Create