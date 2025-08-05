import { supabase } from "./supabaseClient";

// Signup Function
export const signUp = async ({ email, password }) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });
  if (error) throw error;
  return data;
};

// Login Function
export const login = async ({ email, password }) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  return data;
};

// Logout Function
export const logout = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};
