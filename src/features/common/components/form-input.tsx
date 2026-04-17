export default function FormInput({
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`bg-gray-100 dark:bg-zinc-700 px-4 py-2 rounded-md dark:text-white text-gray-900 placeholder-gray-400 dark:placeholder-gray-500 ${className}`}
    />
  );
}
