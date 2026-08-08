import styles from "../styles/CategoryFilter.module.css";

type CategoryFilterProps = {
  selected: string;
  setSelected: React.Dispatch<React.SetStateAction<string>>;
};

const categories = [
  "All",
  "Action",
  "Racing",
  "Two Player",
  "Sports",
  "Shooting",
];

export default function CategoryFilter({
  selected,
  setSelected,
}: CategoryFilterProps) {
  return (
    <div className={styles.container}>
      {categories.map((category) => (
        <button
  key={category}
  onClick={() => setSelected(category)}
  className={`${styles.button} ${
    selected === category ? styles.active : ""
  }`}
>
          {category}
        </button>
      ))}
    </div>
  );
}