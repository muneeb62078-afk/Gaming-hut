import { Suspense } from "react";
import GamesClient from "../../components/GamesClient";

export default function GamesPage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <GamesClient />
    </Suspense>
  );
}