const LOCATIONS = [
  {
    name: "Rexburg",
    url: "https://booking.buttersoftware.com/subscriptions?tenant-handle=linksindoor&club-id=13",
  },
  {
    name: "Pocatello",
    url: "https://booking.buttersoftware.com/subscriptions?tenant-handle=linksindoor&club-id=12",
  },
  {
    name: "Greenbox (Vernal)",
    url: "https://booking.buttersoftware.com/subscriptions?tenant-handle=greenboxindoorgolf&club-id=19&plan=pass-64",
  },
];

export default function SalesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Sales</h1>
        <p className="mt-1 text-sm text-gray-500">
          Quick links to each location&apos;s subscription page — open the right one when closing
          a sale on a call.
        </p>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white">
        <ul className="divide-y divide-gray-100">
          {LOCATIONS.map((loc) => (
            <li key={loc.name} className="flex items-center justify-between px-4 py-3">
              <span className="text-sm font-medium text-gray-900">{loc.name}</span>
              <a
                href={loc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
              >
                Open subscription page
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
