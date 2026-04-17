export default function ChainListItem({
  name,
  icon,
  onClick,
}: {
  name: string;
  icon: JSX.Element;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className="flex flex-row items-center p-2 mt-2 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-black dark:hover:bg-opacity-30 text-gray-900 dark:text-white"
    >
      <div className="mr-2 dark:fill-current dark:text-white">{icon}</div>
      {name}
    </div>
  );
}
