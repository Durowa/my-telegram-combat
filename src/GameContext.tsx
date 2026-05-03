import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { useRegisterUser } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

interface GameContextType {
  telegramId: string;
  isRegistered: boolean;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [telegramId] = useState("123456");
  const [isRegistered, setIsRegistered] = useState(false);
  const { toast } = useToast();
  
  const register = useRegisterUser();

  useEffect(() => {
    if (!isRegistered) {
      register.mutate(
        { data: { telegramId, username: "Player1" } },
        {
          onSuccess: () => {
            setIsRegistered(true);
          },
          onError: (error) => {
            console.error("Failed to register user", error);
            toast({
              title: "Ошибка",
              description: "Не удалось загрузить профиль. Попробуйте обновить страницу.",
              variant: "destructive"
            });
          }
        }
      );
    }
  }, [telegramId, isRegistered, register, toast]);

  return (
    <GameContext.Provider value={{ telegramId, isRegistered }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGameContext() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error("useGameContext must be used within a GameProvider");
  }
  return context;
}
