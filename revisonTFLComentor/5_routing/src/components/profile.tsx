import { useParams } from "react-router-dom";

function Profile(){
    const {username}=useParams();
    return(
        <div>
            <h2>profile of {username}</h2>
        </div>
    )
}
export default Profile;