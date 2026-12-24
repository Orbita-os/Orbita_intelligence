export type ChatRole = "user" | "assistant";
export type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
  created_at?: string;
};
export type ChatMode = "chat" | "explain" | "solve" | "studio";
