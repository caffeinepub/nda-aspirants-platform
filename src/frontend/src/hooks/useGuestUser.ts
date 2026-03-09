import { useCallback, useState } from "react";

const NAME_KEY = "upcomingchat_name";
const GENDER_KEY = "upcomingchat_gender";

export type GuestGender = "male" | "female" | "other";

export function useGuestUser() {
  const [name, setNameState] = useState<string>(
    () => localStorage.getItem(NAME_KEY) || "",
  );
  const [gender, setGenderState] = useState<GuestGender>(() => {
    const stored = localStorage.getItem(GENDER_KEY);
    return (stored as GuestGender) || "male";
  });

  const setName = useCallback((newName: string) => {
    localStorage.setItem(NAME_KEY, newName);
    setNameState(newName);
  }, []);

  const setGender = useCallback((newGender: GuestGender) => {
    localStorage.setItem(GENDER_KEY, newGender);
    setGenderState(newGender);
  }, []);

  const clearName = useCallback(() => {
    localStorage.removeItem(NAME_KEY);
    localStorage.removeItem(GENDER_KEY);
    setNameState("");
    setGenderState("male");
  }, []);

  const hasName = name.trim().length > 0;

  return { name, gender, setName, setGender, hasName, clearName };
}
