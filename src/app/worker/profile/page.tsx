"use client";

import React, { useState } from "react";
import toast from "react-hot-toast";
import {
  updatePassword,
  EmailAuthProvider,
  reauthenticateWithCredential,
} from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function WorkerProfilePage() {
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [savingPassword, setSavingPassword] = useState(false);

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!passwordForm.currentPassword) {
      toast.error("Enter current password");
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    const firebaseUser = auth.currentUser;

    if (!firebaseUser || !firebaseUser.email) {
      toast.error("Not authenticated");
      return;
    }

    setSavingPassword(true);

    try {
      const credential = EmailAuthProvider.credential(
        firebaseUser.email,
        passwordForm.currentPassword
      );

      await reauthenticateWithCredential(firebaseUser, credential);
      await updatePassword(firebaseUser, passwordForm.newPassword);

      toast.success("Password updated!");

      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error: any) {
      if (error.code === "auth/wrong-password") {
        toast.error("Wrong current password");
      } else {
        toast.error("Failed to update password");
      }
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Profile</h1>
      <form onSubmit={handleChangePassword} className="space-y-3 mt-4">
        <input
          type="password"
          placeholder="Current Password"
          value={passwordForm.currentPassword}
          onChange={(e) =>
            setPasswordForm({ ...passwordForm, currentPassword: e.target.value })
          }
          className="border p-2 w-full"
        />
        <input
          type="password"
          placeholder="New Password"
          value={passwordForm.newPassword}
          onChange={(e) =>
            setPasswordForm({ ...passwordForm, newPassword: e.target.value })
          }
          className="border p-2 w-full"
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={passwordForm.confirmPassword}
          onChange={(e) =>
            setPasswordForm({
              ...passwordForm,
              confirmPassword: e.target.value,
            })
          }
          className="border p-2 w-full"
        />
        <button className="bg-black text-white px-4 py-2">
          {savingPassword ? "Updating..." : "Change Password"}
        </button>
      </form>
    </div>
  );
}