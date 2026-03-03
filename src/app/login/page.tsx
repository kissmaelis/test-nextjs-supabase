import { login, signup } from './actions'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LoginPage() {
  return (
    <form className="space-y-6 justify-center items-center flex flex-col">
      <div className="space-y-2">
        <Label  htmlFor="email">Email:</Label>
        <Input id="email" name="email" type="email" required />
      </div>
      <div>
        <Label htmlFor="password">Password:</Label>
        <Input id="password" name="password" type="password" required />
      </div>
      <div>
        <Button formAction={login}>Log in</Button>
        <Button formAction={signup}>Sign up</Button>  
      </div>
    </form>
  )
}