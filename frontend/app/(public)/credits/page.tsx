import Link from "next/link";

const credits = [
  { destination: "Santorini Paradise", title: "Santorini Oia", creator: "Vitka Vitkovic", source: "https://flickr.com/photos/134249166@N07/19013583640/", license: "https://creativecommons.org/publicdomain/zero/1.0/", licenseLabel: "CC0" },
  { destination: "Santorini Paradise", title: "Windmills, Oia", creator: "rumer279", source: "https://flickr.com/photos/7960713@N05/2600411986/", license: "https://creativecommons.org/licenses/by/2.0/", licenseLabel: "CC BY 2.0" },
  { destination: "Swiss Alps Adventure", title: "View from Murren", creator: "Dmitry Djouce", source: "https://flickr.com/photos/nothingpersonal/50432941512/", license: "https://creativecommons.org/licenses/by/2.0/", licenseLabel: "CC BY 2.0" },
  { destination: "Swiss Alps Adventure", title: "The Bernese Oberland – Hiking paradise", creator: "Madhu nair", source: "https://flickr.com/photos/61421052@N07/18881777463/", license: "https://creativecommons.org/licenses/by/2.0/", licenseLabel: "CC BY 2.0" },
  { destination: "Tokyo City Lights", title: "Neons", creator: "Thanakrit Gu", source: "https://flickr.com/photos/dollarside/36837208856/", license: "https://creativecommons.org/licenses/by/2.0/", licenseLabel: "CC BY 2.0" },
  { destination: "Tokyo City Lights", title: "IMGP2385", creator: "YAHAGI ASHIGARA", source: "https://flickr.com/photos/132796418@N06/19144089740/", license: "https://creativecommons.org/publicdomain/zero/1.0/", licenseLabel: "CC0" },
  { destination: "Maasai Mara Safari", title: "Lioness on Masai Mara National Reserve", creator: "Ale", source: "https://flickr.com/photos/21727800@N06/2184776311/", license: "https://creativecommons.org/licenses/by/2.0/", licenseLabel: "CC BY 2.0" },
  { destination: "Maasai Mara Safari", title: "An Interesting Animal", creator: "Justin Jensen", source: "https://flickr.com/photos/justinjensen/5962394126/", license: "https://creativecommons.org/licenses/by/2.0/", licenseLabel: "CC BY 2.0" },
  { destination: "Parisian Romance", title: "Eiffel tower from Port Neuf", creator: "Harish Rao", source: "https://flickr.com/photos/harish_rao/8446882347/", license: "https://creativecommons.org/licenses/by/2.0/", licenseLabel: "CC BY 2.0" },
  { destination: "Parisian Romance", title: "Paris", creator: "Marcos Fernandes", source: "https://flickr.com/photos/marcos_fernandes/6805027170/", license: "https://creativecommons.org/licenses/by/2.0/", licenseLabel: "CC BY 2.0" },
  { destination: "Bali Wellness Retreat", title: "Untitled", creator: "ami harikoshi", source: "https://flickr.com/photos/ami_harikoshi/28197266224/", license: "https://creativecommons.org/licenses/by/2.0/", licenseLabel: "CC BY 2.0" },
  { destination: "Bali Wellness Retreat", title: "_DSC9605c", creator: "Selamat Made", source: "https://flickr.com/photos/jedavillabali/7225866032/", license: "https://creativecommons.org/licenses/by/2.0/", licenseLabel: "CC BY 2.0" },
  { destination: "Dubai Luxury Escape", title: "Burj Khalifa", creator: "Jose Aliling", source: "https://flickr.com/photos/choaliling/32902399640/", license: "https://creativecommons.org/licenses/by/2.0/", licenseLabel: "CC BY 2.0" },
  { destination: "Dubai Luxury Escape", title: "Dubai Fountain", creator: "Manny Fresh", source: "https://flickr.com/photos/123915497@N08/17640489421/", license: "https://creativecommons.org/licenses/by/2.0/", licenseLabel: "CC BY 2.0" },
  { destination: "Great Barrier Reef Dive", title: "Great Barrier Reef, Eddy Reef off Mission Beach", creator: "Paul Toogood", source: "https://flickr.com/photos/mission-beach/6957956239/", license: "https://creativecommons.org/licenses/by/2.0/", licenseLabel: "CC BY 2.0" },
  { destination: "Great Barrier Reef Dive", title: "Snorkelling Port Douglas outer reef", creator: "lin padgham", source: "https://flickr.com/photos/linpadgham/50917790566/", license: "https://creativecommons.org/licenses/by/2.0/", licenseLabel: "CC BY 2.0" },
];

export default function CreditsPage() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <p className="mb-4 text-[11px] uppercase tracking-[0.22em] text-accent">Attribution</p>
        <h1 className="text-4xl font-semibold tracking-tight text-neutral-900">Photo credits</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-neutral-500">
          Destination photography comes from the Same Energy Creative Commons
          index. Each image is used with attribution and may have been resized
          for the web.
        </p>

        <div className="mt-12 overflow-x-auto border border-neutral-200 bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-neutral-200 text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                <th className="px-4 py-4">Destination</th>
                <th className="px-4 py-4">Photo</th>
                <th className="px-4 py-4">Creator</th>
                <th className="px-4 py-4">License</th>
                <th className="px-4 py-4">Source</th>
              </tr>
            </thead>
            <tbody>
              {credits.map((c) => (
                <tr key={`${c.destination}-${c.title}`} className="border-b border-neutral-200 align-top last:border-0">
                  <td className="px-4 py-4 text-neutral-900">{c.destination}</td>
                  <td className="px-4 py-4 text-neutral-500">{c.title}</td>
                  <td className="px-4 py-4 text-neutral-500">{c.creator}</td>
                  <td className="px-4 py-4">
                    <a href={c.license} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-4 hover:text-accent-hover">
                      {c.licenseLabel}
                    </a>
                  </td>
                  <td className="px-4 py-4">
                    <a href={c.source} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-4 hover:text-accent-hover">
                      View source
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Link href="/destinations" className="mt-10 inline-flex items-center gap-2 border-b border-accent pb-1 text-sm text-neutral-900 transition-colors hover:text-accent">
          ← Back to destinations
        </Link>
      </div>
    </div>
  );
}
