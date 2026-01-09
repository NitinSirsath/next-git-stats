"use client";

import { ChangeEvent, useCallback, useRef, useState } from "react";
import useGithubUsername, { TRepo, TUser } from "../hooks/use-github-profile";
import { baseBtn } from "../page";
import clsx from "clsx";

const debounce = (fn: (value: string) => void, delay: number) => {
  let timer: ReturnType<typeof setTimeout>;

  return (val: string) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn(val);
    }, delay);
  };
};

const RENDER_OPTIONS = [
  { label: "Profile", value: true },
  { label: "Repos", value: false },
];

export default function ClientRender() {
  const [isProfileRender, setIsProfileRender] = useState(true);

  const { getUserProfile, getUserRepos, isLoading, data, repoData } =
    useGithubUsername();
  const debouncedSearch = useRef(
    debounce((val: string) => {
      getUserProfile(val);
      getUserRepos(val);
    }, 900)
  ).current;

  const handleInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      debouncedSearch(e.target.value);
    },
    [debouncedSearch]
  );
  return (
    <div>
      <h1 className="font-bold text-3xl uppercase mb-2">Client rendering</h1>
      <div className="flex gap-4">
        <input
          className="p-2 w-full border border-gray-200 rounded-md"
          placeholder="Search..."
          onChange={handleInputChange}
        />
        <div className="flex gap-2">
          {RENDER_OPTIONS.map(({ label, value }) => (
            <button
              key={label}
              className={clsx(
                baseBtn,
                isProfileRender === value ? "bg-white" : "bg-white/60"
              )}
              onClick={() => setIsProfileRender(value)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {isLoading && "fetching"}

      <div>
        {isProfileRender ? (
          <RenderProfile data={data} />
        ) : (
          <RenderRepos data={repoData} />
        )}
      </div>
    </div>
  );
}

const RenderProfile = ({ data }: { data: TUser | null }) => {
  return (
    <div>
      {data && data.status === "404" ? (
        <div className="my-4 text-red-700 bg-white p-4 rounded-lg">
          Not Found
        </div>
      ) : (
        <>
          {data ? (
            <div className="bg-card my-4 border-amber-50 rounded-lg text-gray-600 bg-white p-4">
              <div>
                <span className="text-xs">Name</span>
                <p className="text-bold text-red-500">
                  {data?.name || "--No Name"}
                </p>
                <p className="pt-2 italic text-gray-400">{data?.bio}</p>
              </div>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
};
const RenderRepos = ({ data }: { data: TRepo[] | null }) => {
  const [filteredData, setFilteredData] = useState<TRepo[] | null>(data);

  const handleFilter = (val: string) => {
    if (!data) return;
    const search = val.toLowerCase();

    const filtered = data.filter((element) =>
      element.name.toLowerCase().includes(search)
    );
    setFilteredData(filtered);
  };

  const debounceSearch = useRef(
    debounce((val: string) => {
      handleFilter(val);
    }, 800)
  ).current;

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    debounceSearch(e.target.value);
  };

  return (
    <div>
      {data && data.status === "404" ? (
        <div className="my-4 text-red-700 bg-white p-4 rounded-lg">
          Not Found
        </div>
      ) : (
        <>
          {data ? (
            <div className="bg-card my-4 border-amber-50 rounded-lg text-gray-600 bg-white p-4">
              <input
                className="p-2 w-full border border-gray-200 rounded-md"
                placeholder="Search..."
                onChange={handleSearch}
              />
              <div className="p-4">
                {filteredData?.map((element, index) => {
                  return (
                    <li key={index}>
                      <a
                        href={element.html_url}
                        target="_blank"
                        className="text-blue-600 underline"
                      >
                        {element.name}
                      </a>
                    </li>
                  );
                })}
              </div>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
};
