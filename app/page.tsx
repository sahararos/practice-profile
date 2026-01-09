import Counter from "./components/Counter";


export default function Home() {


  return (
    <>
      <main>
        <div className="flex flex-col items-center justify-center mt-6">
            <h1 className="text-rose-400 pb-4">Home page</h1>
            <Counter />
        </div>
      </main>
    </>
  );
}


