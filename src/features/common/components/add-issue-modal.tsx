import { useState } from "react";
import Modal from "./modal";
import { useCreateSuggestion } from "../hooks/useGuildQueries";

export default function AddIssueModal({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}) {
  const [value, setValue] = useState("");
  const { mutate: createSuggestion, isLoading } = useCreateSuggestion();

  const handleSubmit = () => {
    if (!value.trim()) return;
    createSuggestion(
      { suggestion: value },
      {
        onSuccess: () => {
          setValue("");
          setIsOpen(false);
        },
      }
    );
  };

  return (
    <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Suggest a feature">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
        className="rounded-md p-4 bg-white dark:bg-zinc-900 flex flex-col dark:text-white text-gray-900 w-[90vw] h-[80vh] lg:w-[50vw]"
      >
        <h2 className="text-xl font-bold mb-2 dark:text-white text-gray-900">
          Feature Request
        </h2>
        <p className="text-sm dark:text-gray-400 text-gray-500 mb-4">
          Describe the feature you would like to see.
        </p>
        <textarea
          className="mt-4 resize-none h-[70%] bg-gray-100 dark:bg-zinc-700 px-4 py-2 rounded-md mb-4 dark:text-white text-gray-900 placeholder-gray-400 dark:placeholder-gray-500"
          placeholder="Drop your suggestions here. After submitting, tag the issue with >open< and >feature< to mirror it on this page for voting and funding"
          onChange={(e) => setValue(e.target.value)}
          value={value}
        />
        <button
          onClick={handleSubmit}
          disabled={isLoading || !value.trim()}
          className="px-4 py-2 bg-lime-500 dark:bg-lime-600 text-white rounded-md hover:bg-lime-600 dark:hover:bg-lime-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Submitting..." : "Submit"}
        </button>
      </div>
    </Modal>
  );
}
