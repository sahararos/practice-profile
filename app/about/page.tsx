import Link from "next/link"

function AboutPage() {
  return (

    <>
      <main>
        <Link 
            href="/"
            className="hover:text-amber-500 text-teal-300"
        >
                Back home
        </Link>
        <div className="flex flex-col items-center justify-center mt-6">
            <h1 className="text-teal-300">About page</h1>
            <p className="pt-6">Here is some content.</p>
        </div>
      </main>
    </>
  );
}


export default AboutPage;