"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {

  let [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((res) => {
        setStudents(res);
      });
  }, []);

  return (
    <div>
      {students.map((student) => (
        <div key={student.id}>
          <h2>{student.name}</h2>
          <p>{student.email}</p>
          <p>{student.address}</p>
          <p>{student.age}</p>
        </div>
      ))}
    </div>
  )
}
