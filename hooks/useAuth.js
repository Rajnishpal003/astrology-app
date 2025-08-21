// components/Auth.js
"use client";

import { useState } from "react";
import { signup, login, logout, signInWithGoogle } from "../lib/auth";
import { useAuth } from "../hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const user = useAuth();

  if (user) {
    return (
      <div className="text-center space-y-4">
        <p className="text-sm">Welcome, {user.email || user.displayName}</p>
        <Button onClick={logout} variant="destructive">Logout</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <Input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <Input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button onClick={() => signup(email, password)}>Sign Up</Button>
      <Button onClick={() => login(email, password)} variant="secondary">Login</Button>
      <Button onClick={signInWithGoogle} className="bg-red-500 hover:bg-red-600">
        Continue with Google
      </Button>
    </div>
  );
}
