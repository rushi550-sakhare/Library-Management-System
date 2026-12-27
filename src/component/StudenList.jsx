export default function StudentList(props) {

    function delet(id) {
        console.log("id", id)
        props.setStudentData(
            props.studentdata.filter((obj) => obj.StudntID !== id)
        )


    }

   
    return (
        <>
            <h1>Student list </h1>
            <div>

                {
                    props.studentdata.map((obj) => (
                        <div key={obj.StudntID}>
                            Student Id :- {obj.StudntID} <br />
                            Student Email id :- {obj.Studentemail}
                            <br />
                            <button onClick={() => delet(obj.StudntID)}>delete</button>
                           


                        </div>
                    ))
                }
            </div>
        </>
    )

}