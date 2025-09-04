import React, { ComponentProps, FC } from "react";
import cn from "classnames";
import styles from "./Button.module.css";

export const Button: FC<ComponentProps<"button">> = ({
  className,
  ...buttonProps
}) => {
  return <button className={cn(styles.button, className)} {...buttonProps} />;
};
