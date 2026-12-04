type Props = {
  steps: number;
  filled: number;
  setFilled: React.Dispatch<React.SetStateAction<number>>;
};

export default function FragmentedProgressBar({
  steps,
  filled,
  setFilled,
}: Props) {
  return (
    <div className="progbar-container">
      {Array.from({ length: steps }, (_, index) => (
        <button
          onClick={() => setFilled(index)}
          key={index}
          className={`progbar-step ${
            index === filled
              ? `progbar-step-current`
              : index < filled
                ? `progbar-step-filled`
                : ``
          }`}
        ></button>
      ))}
    </div>
  );
}
