export default function SucessMessage(){
    return (
        <div>
            <h1>Form submitted Sucessfully!</h1>
            <p>Fullname:{props.fullname}</p>
            <p>Email:{props.email}</p>
             <button>onClick={()=>props.onLogout(false)}Logout</button>
        </div>
    );

}