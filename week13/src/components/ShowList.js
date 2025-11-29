import React from "react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function ShowList() {

    const [students, loadStudentsList] = useState([]);

    const getStudents = () => {
        const xhr = new XMLHttpRequest();

        xhr.open("GET", "https://6916b64ca7a34288a27e1d08.mockapi.io/students");
        xhr.send();

        xhr.onload = () => {
            if (xhr.status === 200) {
                const res = JSON.parse(xhr.response);
                loadStudentsList(res);
            } else {
                console.log(xhr.status, xhr.statusText);
            }
        }
    };

    useEffect(() => {
        getStudents();
    }, []);
    
    function deleteStudents() {
        const id = prompt("삭제할 학생의 ID:");
        if (!id) return;
            
        const xhr = new XMLHttpRequest();

        xhr.open("DELETE",`https://6916b64ca7a34288a27e1d08.mockapi.io/students/${id}`);
        xhr.setRequestHeader("content-type", "application/json");
        xhr.send();

        xhr.onload = () => {
            if (xhr.status === 200) {
                const res = JSON.parse(xhr.response);
                alert(JSON.stringify(res));
                getStudents();
            } else {
                console.log(xhr.status, xhr.statusText);
            }
        }
    }
    
    return (
        <div>
            <div className="container">
                <h2 className="title"> 학생 목록 </h2>

                <div className="btnset">
                    <Link to="/create">
                        <button className="btn btnCreateLoad">추가하기</button>
                    </Link>
                    <Link to="/update">
                        <button className="btn btnUpdate">수정하기</button>
                    </Link>
                    <button className="btn btnDelete" onClick={deleteStudents} >삭제하기</button>
                </div>

                <table className="list">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>이름</th>
                            <th>나이</th>
                            <th>E-mail</th>
                            <th>전화번호</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map((student) => (
                            <tr key={student.id}>
                                <td>{student.id}</td>
                                <td>{student.name}</td>
                                <td>{student.age}</td>
                                <td>{student.email}</td>
                                <td>{student.phone}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>    
            </div> 
        </div>
    )                            
}

export default ShowList;