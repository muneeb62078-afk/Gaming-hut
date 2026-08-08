import styles from "../styles/SearchBar.module.css";

type SearchBarProps = {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
};

export default function SearchBar({
  search,
  setSearch,
}: SearchBarProps) {
  return (
    <section className={styles.container}>
     <input
  type="text"
  placeholder="🔍 Search games..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className={styles.input}
/>
    </section>
  );
}