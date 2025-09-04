import { FC } from "react";
import { Button } from "./ui/Button/Button";
import styles from "./LoadMoreButton.module.css";

interface LoadMoreButtonProps {
  onClick: () => void;
  isLoadingMore: boolean;
  hasNextPage: boolean;
}

export const LoadMoreButton: FC<LoadMoreButtonProps> = ({
  onClick,
  isLoadingMore,
  hasNextPage,
}) => {
  if (!hasNextPage) {
    return <p>All applications seen</p>;
  }

  return (
    <Button
      onClick={onClick}
      disabled={isLoadingMore}
      className={styles.loadMoreButton}
    >
      {isLoadingMore ? "Loading..." : "Load more"}
    </Button>
  );
};
