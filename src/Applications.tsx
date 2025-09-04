import React from "react";
import SingleApplication from "./SingleApplication";
import styles from "./Applications.module.css";
import { useInfiniteQuery } from "@tanstack/react-query";
import { parseLinkHeader } from "./http/link";
import { Application } from "./types/Application";
import { LoadMoreButton } from "./LoadMoreButton";

const APPLICATIONS_PER_PAGE = 5;

const Applications = () => {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isError } =
    useInfiniteQuery({
      queryKey: ["applications"],
      initialPageParam: `http://localhost:3001/api/applications?_page=1&_limit=${APPLICATIONS_PER_PAGE}`,
      queryFn: async ({ pageParam }) => {
        const result = await fetch(pageParam);
        const data = (await result.json()) as Application[];
        const meta = parseLinkHeader(result.headers.get("Link"));
        return { data, meta };
      },
      getNextPageParam: (lastPage, allPages, lastPageParam) => {
        const next = lastPage.meta.find(
          (entry) => entry.params.rel === "next"
        )?.url;
        const last = lastPage.meta.find(
          (entry) => entry.params.rel === "last"
        )?.url;
        if (lastPageParam === last) {
          return undefined;
        }
        return next;
      },
    });

  const applications = data?.pages.flatMap((page) => page.data);

  return (
    <div className={styles.Applications}>
      {applications?.map((application) => (
        <SingleApplication key={application.id} application={application} />
      ))}
      {isError && <p>Error loading applications</p>}
      <div className={styles.footer}>
        {applications?.length > 0 ? (
          <LoadMoreButton
            onClick={() => fetchNextPage()}
            isLoadingMore={isFetchingNextPage}
            hasNextPage={hasNextPage}
          />
        ) : applications?.length === 0 ? (
          <p>No applications found</p>
        ) : (
          <p>Loading…</p>
        )}
      </div>
    </div>
  );
};

export default Applications;
