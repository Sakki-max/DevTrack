import { FaArrowUp } from "react-icons/fa";

export default function DashboardCard({
  title,
  value,
  color,
}) {
  return (
    <div
      className="
      relative
      overflow-hidden
      rounded-3xl
      backdrop-blur-2xl
      bg-white/20
      border
      border-white/20
      shadow-2xl
      p-6
      transition-all
      duration-500
      hover:-translate-y-3
      hover:scale-105
      hover:shadow-cyan-500/40
      group
    "
    >
      {/* Glow */}

      <div
        className="
        absolute
        -top-20
        -right-20
        w-40
        h-40
        rounded-full
        bg-cyan-400/20
        blur-3xl
        group-hover:bg-cyan-400/40
        transition
      "
      ></div>

      <div className="relative z-10">

        <div className="flex justify-between items-center">

          <div>

            <p className="text-gray-500 font-medium">
              {title}
            </p>

            <h1 className="text-5xl font-bold mt-5">
              {value}
            </h1>

          </div>

          <div
            className={`
            w-16
            h-16
            rounded-2xl
            flex
            items-center
            justify-center
            text-white
            shadow-xl
            ${color}
          `}
          >
            <FaArrowUp size={22} />
          </div>

        </div>

        <div className="mt-8">

          <span
            className="
            text-green-400
            font-semibold
          "
          >
            ▲ +12%
          </span>

          <span className="ml-2 text-gray-500">
            from last month
          </span>

        </div>

      </div>

    </div>
  );
}