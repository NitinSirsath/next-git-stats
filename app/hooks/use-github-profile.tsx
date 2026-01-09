import { useState } from "react";

export interface TUser {
  id: string;
  name: string;
  status: string;
  bio: string;
}

export interface TRepo {
  id: number;
  name: string;
  html_url: string;
}
const url = "https://api.github.com/users/";

const useGithubUsername = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<TUser | null>(null);
  const [repoData, setRepoData] = useState<TRepo[] | null>(null);

  const getUserProfile = async (userName: string) => {
    if (!userName) return;
    setIsLoading(true);
    const response = await fetch(url + userName);
    const result: TUser = await response.json();
    setIsLoading(false);
    setData(result);
  };
  const getUserRepos = async (userName: string) => {
    if (!userName) return;
    setIsLoading(true);
    const response = await fetch(url + userName + "/repos");
    const result: TRepo[] = await response.json();
    setIsLoading(false);
    setRepoData(result);
  };

  return { getUserProfile, getUserRepos, isLoading, data, repoData };
};

export default useGithubUsername;
