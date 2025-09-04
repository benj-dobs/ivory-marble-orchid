import cn from "classnames";
import { gbpFormatter } from "./formatters/currency";
import { formatDate } from "./formatters/date";
import styles from "./SingleApplication.module.css";
import { Application } from "./types/Application";

interface SingleApplicationProps {
  application: Application;
}

const SingleApplication = ({ application }: SingleApplicationProps) => {
  return (
    <div className={styles.SingleApplication}>
      <div className={styles.cell}>
        <sub>Company</sub>
        {application.company}
      </div>
      <div className={styles.cell}>
        <sub>Name</sub>
        {application.first_name} {application.last_name}
      </div>
      <div className={styles.cell}>
        <sub>Email</sub>
        <a href={`mailto:${application.email}`}>{application.email}</a>
      </div>
      <div className={cn(styles.cell, styles.numeric)}>
        <sub>Loan amount</sub>
        {gbpFormatter.format(application.loan_amount)}
      </div>
      <div className={cn(styles.cell, styles.numeric)}>
        <sub>Application date</sub>
        {formatDate(application.date_created)}
      </div>
      <div className={cn(styles.cell, styles.numeric)}>
        <sub>Expiry date</sub>
        {formatDate(application.expiry_date)}
      </div>
    </div>
  );
};

export default SingleApplication;
