import { URLShottern } from "@/components/url-shottern";


export default function Home() {
  return (
    <div className="bg-accent h-screen">
      <div className="w-full flex p-8 items-center justify-center font-bold text-3xl">
        URL Shottener
      </div>
      <URLShottern />

    </div>
  );
}
