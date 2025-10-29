import styles from "./dailybudget.module.css";

export const DailyBudget = ({ value }) => {
  const formater = new Intl.NumberFormat("pt-br", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <p className={styles.dailybudget}>
        {formater.format(value)}
    </p>
  );
};
