import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { LoadMoreButton } from "./LoadMoreButton";

describe("LoadMoreButton", () => {
  it('renders "Load more" button when hasNextPage is true and isLoadingMore is false', () => {
    render(
      <LoadMoreButton
        onClick={() => {}}
        isLoadingMore={false}
        hasNextPage={true}
      />
    );
    expect(
      screen.getByRole("button", { name: /load more/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("button")).not.toBeDisabled();
  });

  it('renders "Loading..." and disables button when isLoadingMore is true', () => {
    render(
      <LoadMoreButton
        onClick={() => {}}
        isLoadingMore={true}
        hasNextPage={true}
      />
    );
    expect(
      screen.getByRole("button", { name: /loading/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it('renders "All applications seen" when hasNextPage is false', () => {
    render(
      <LoadMoreButton
        onClick={() => {}}
        isLoadingMore={false}
        hasNextPage={false}
      />
    );
    expect(screen.getByText(/all applications seen/i)).toBeInTheDocument();
  });

  it("calls onClick when button is clicked", () => {
    const onClick = vi.fn();
    render(
      <LoadMoreButton
        onClick={onClick}
        isLoadingMore={false}
        hasNextPage={true}
      />
    );
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
