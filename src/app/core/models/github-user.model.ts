// Interfaz que describe la respuesta de la API pública de GitHub
// Endpoint: https://api.github.com/users/:username
// Solo declaramos los campos que la app usa; la respuesta real trae más.
export interface GithubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  location: string | null;
  public_repos: number;
  followers: number;
  following: number;
  company: string | null;
  blog: string | null;
  created_at: string;
}
