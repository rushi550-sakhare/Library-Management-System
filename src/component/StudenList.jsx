export default function StudentList(props){
    return(
        <>
        <h1>Student list </h1>
        <div>

         {
            props.studentdata.map((obj)=>(
                <div key={obj.StudntID}>
                    Student Id :- {obj.StudntID} <br />
                    Student Email id :- {obj.Studentemail}

                </div>
            ))
         }
        </div>
        </>
    )

}