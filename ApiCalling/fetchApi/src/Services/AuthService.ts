import type { LoginRequest } from "../Entities/LoginRequest";
import type { User } from "../Entities/User";

const API_Base_URL="http://localhost:5139/api/auth";

class AuthService
{
    async Register(user: User): Promise<User | null>{
        const response=await fetch(`${API_Base_URL}/register`,{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(user)
        });
        if(!response.ok)
        {
            throw new Error(`failed to fetch Products: ${response.status}`);
        }
        return response.json() as Promise<User | null>;
    }


     async Login(user: LoginRequest): Promise<User | null>{
        const response=await fetch(`${API_Base_URL}/login`,{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(user)
        });
        if(!response.ok)
        {
             return null;
        }
         return await response.json() as User | null;
     }
}
export default new AuthService();


