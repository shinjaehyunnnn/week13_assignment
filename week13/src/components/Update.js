import React from 'react';
import {useState, useRef} from 'react';
import { Link } from 'react-router-dom';

export default function Update() {
    const [id, setId] = useState("");
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    const [count, setCount] = useState(0);

    const idRef = useRef(null);
    const nameRef = useRef(null);
    const ageRef = useRef(null);
    const emailRef = useRef(null);
    const phoneRef = useRef(null);

    const timeRef = useRef(null);


    const loadStudent = () => {
        if((!id.trim())) {
            idRef.current.focus();
            return;
        }

        const xhr = new XMLHttpRequest();

        xhr.open("GET",`https://6916b64ca7a34288a27e1d08.mockapi.io/students/${id}`);
        xhr.send();

        xhr.onload = () => {
            if (xhr.status === 200) {
                const res = JSON.parse(xhr.response);
                setName(res.name);
                setAge(String(res.age));
                setEmail(res.email);
                setPhone(res.phone);
            } else {
                alert("존재하지 않는 ID입니다.");
                console.log(xhr.status, xhr.statusText);
            }
        }
    }

    const checkDebounce = (field, value) => {
        if (timeRef.current) {
            clearTimeout(timeRef.current);
        }

        timeRef.current = setTimeout(() => {
            updateStudents(field, value);
        }, 1000);
    };

    const updateStudents = (field, value) => {
        if((!id.trim())) {
            idRef.current.focus();
            return;
        }

        if(field === "name") {
            setName(value);
        }
        if(field === "age") {
            setAge(value);
        }
        if(field === "email") {
            setEmail(value);
        }
        if(field === "phone") {
            setPhone(value);
        }


        const newName = field === "name" ? value : name;
        const newAge = field === "age" ? value : age;
        const newEmail = field === "email" ? value : email;
        const newPhone = field === "phone" ? value : phone;

        if(field === "name") {
            if(newName.trim() === "") {
            nameRef.current.focus();
            return;
            }
        } else if (field === "age") {
            if(newAge !== "" && Number(newAge) <= 0) {
                ageRef.current.focus();
                return;
            }
        } else if (field === "email") {
            if(newEmail.trim() === "") {
                emailRef.current.focus();
                return;
            }
        } else if (field === "phone") {
            if(newPhone.trim() === "") {
                phoneRef.current.focus();
                return;
            }   
        }

        const xhr = new XMLHttpRequest();

        xhr.open("PUT",`https://6916b64ca7a34288a27e1d08.mockapi.io/students/${id}`);
        xhr.setRequestHeader("content-type", "application/json");

        const data = {name: newName, age: newAge, email: newEmail, phone: newPhone};
        xhr.send(JSON.stringify(data));

        xhr.onload = () => {
            if (xhr.status === 200) {
                setCount(count + 1);
            } else {
                console.log(xhr.status, xhr.statusText);
            }
        }
    }

    return (
        <div className="container">
            <h2 className="title"> 학생 수정 </h2>

            <p>수정 횟수 : {count} </p>

            <div>
              <label>수정할 학생 ID</label>
              <input className="loadInput" ref={idRef} type="text" id="id" value={id} onChange={(e) => setId(e.target.value)} />
              <button className="btn btnCreateLoad" style={{ margin: "10px" }} onClick={loadStudent}>불러오기</button>
            </div>


            <div>
                <div className="mb-3">
                    <label>이름</label>
                    <input ref={nameRef} type="text" id="name" value={name} onChange={(e) => {setName(e.target.value); checkDebounce("name", e.target.value)}} />
                </div>
                <div className="mb-3">
                    <label>나이</label>
                    <input ref={ageRef} type="number" id="age" value={age} onChange={(e) => {setAge(e.target.value); checkDebounce("age", e.target.value)}} />
                </div>
                <div className="mb-3">
                    <label>E-mail</label>
                    <input ref={emailRef} type="text" id="email" value={email} onChange={(e) => {setEmail(e.target.value); checkDebounce("email", e.target.value)}} />
                </div>
                <div className="mb-3">
                    <label>전화번호</label>
                    <input ref={phoneRef} type="text" id="phone" value={phone} onChange={(e) => {setPhone(e.target.value); checkDebounce("phone", e.target.value)}} />
                </div>
            </div>

            <Link to="/">
                <button className="btn btnList">
                    목록
                </button>
            </Link>
        </div>
    )
}

