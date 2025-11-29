import React from 'react';
import {useState, useRef} from 'react';
import { Link } from 'react-router-dom';

export default function Create() {
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    const nameRef = useRef(null);
    const ageRef = useRef(null);
    const emailRef = useRef(null);
    const phoneRef = useRef(null);


    const postStudents = () => {
        if((!name.trim())) {
            nameRef.current.focus();
            return;
        }

        if((!age.trim() || age <= 0)) {
            ageRef.current.focus();
            return;
        }

        if((!email.trim())) {
            emailRef.current.focus();
            return;
        }

        if((!phone.trim())) {
            phoneRef.current.focus();
            return;
        }

        const xhr = new XMLHttpRequest();

        xhr.open("POST", "https://6916b64ca7a34288a27e1d08.mockapi.io/students");
        xhr.setRequestHeader("content-Type", "application/json");

        const data = {name, age, email, phone};
        xhr.send(JSON.stringify(data));

        xhr.onload = () => {
            if (xhr.status === 201) {
                setName("");
                setAge(""); 
                setEmail("");
                setPhone("");
            } else {
                console.log(xhr.status, xhr.statusText);
            }
        }
    }

    return (
        <div className="container">
            <h2 className="title"> 학생 추가 </h2>

            <div>
                <div className="mb-3">
                    <label>이름</label>
                    <input ref={nameRef} type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="mb-3">
                    <label>나이</label>
                    <input ref={ageRef} type="number" id="age" value={age} onChange={(e) => setAge(e.target.value)} />
                </div>
                <div className="mb-3">
                    <label>E-mail</label>
                    <input ref={emailRef} type="text" id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="mb-3">
                    <label>전화번호</label>
                    <input ref={phoneRef} type="text" id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
            </div>

            <div className="btnset">
                <button className="btn btnCreateLoad" onClick={postStudents}>
                    추가하기
                </button>

                <Link to="/">
                    <button className="btn btnList">
                       목록
                    </button>
                </Link>
            </div>
        </div>
    )
}

