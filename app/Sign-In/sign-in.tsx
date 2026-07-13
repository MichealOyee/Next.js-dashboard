
import { signIn } from "@/auth";
import { ArrowRightIcon } from '@heroicons/react/20/solid';
import { Button } from '@/app/ui/button';
 
export default function SignIn() {
  return (
    <form
      action={async () => {
        "use server"
        await signIn("github", { redirectTo: "/dashboard" })
      }}
    >
      <Button className="mt-4 w-full">
               Sign in with gitub <ArrowRightIcon className="ml-auto h-5 w-5 text-gray-50" />
             </Button>
    </form>
  )
} 