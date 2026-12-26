export default function LoginPage(props) {

    function Login(event){
         event.preventDefault()
          event.preventDefault()
       
        let Student={
            StudntID : event.target.StudntID.value,
            Studentemail: event.target.Studentemail.value
        }

        props.setStudentData((prev)=>[...prev,Student])
        
        
        event.target.reset()
        

    }


    return (
        <>
            <h1> WelCome to Logine ..👋 </h1>
              <hr /> <br />


                <form onSubmit={Login}>
                    Enter a Roll :- <input type="number" name="StudntID" placeholder="Enter Roll" required />
                    <br />  <hr />
                    Enter Email ID :-<input type="email" name="Studentemail" placeholder="Enter Email" required /> <br />
                    <br />
                    <input type="submit"  value="Login"  />

                    


                </form>
        



        </>
    )
}