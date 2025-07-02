import { login } from "@/backend/service/auth.service";
import { SubmitButton } from "@/components/SubmitButton";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

async function loginAction(formData: FormData) {
  "use server";
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  let data;

  try {
    data = await login(email, password);
  } catch (error) {
    if( error instanceof Error) {
      if(error.message.includes("401")) {
        redirect("/login?error=invalid_credentials");
      }
    }

    redirect("/login?error=server_error");
  }

  const cookieStore = await cookies();
  
  cookieStore.set("token", data.token, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60, // 1 hour
  });

  cookieStore.set("refreshToken", data.token, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24, // 1 day
  });

  redirect('/');
}

interface LoginPageProps {
  searchParams: Promise<{ error?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <form action={loginAction} className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Entrar</h2>
        {error && <div className="mb-4 text-red-600 text-center">{error}</div>}
        <div className="mb-4">
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            name="email"
            className="w-full border rounded px-3 py-2"
            required
            autoFocus
          />
        </div>
        <div className="mb-6">
          <label className="block mb-1 font-medium">Senha</label>
          <input
            type="password"
            name="password"
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>
        <SubmitButton />
      </form>
    </div>
  )

}