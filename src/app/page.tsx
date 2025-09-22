import Image from "next/image";

export default function HomePage() {
  return (
    <section className="space-y-12 text-center">
      {/* Hero */}
      <div className="space-y-4">
        <h2 className="text-5xl font-extrabold text-blue-800">
          Welcome to EduSmart School
        </h2>
        <p className="text-lg text-gray-600">
          Inspiring students with knowledge, creativity, and values.
        </p>
      </div>

      {/* Image */}
      <div className="flex justify-center">
        <Image
          src="/anfal.jpg"
          alt="School Campus"
          width={700}
          height={400}
          className="rounded-2xl shadow-lg border-4 border-blue-700"
          priority
        />
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="bg-blue-100 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-blue-800">Modern Learning</h3>
          <p className="mt-2 text-gray-700">Smart classrooms with latest technology.</p>
        </div>
        <div className="bg-blue-100 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-blue-800">Qualified Teachers</h3>
          <p className="mt-2 text-gray-700">Experienced staff guiding every student.</p>
        </div>
        <div className="bg-blue-100 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-blue-800">Extra Activities</h3>
          <p className="mt-2 text-gray-700">Sports, music, and cultural programs.</p>
        </div>
      </div>
    </section>
  );
}
