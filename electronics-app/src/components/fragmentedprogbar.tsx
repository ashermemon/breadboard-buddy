type Props = {
  steps: number;
  filled: number;
  setFilled: React.Dispatch<React.SetStateAction<number>>;
};

export default function FragmentedProgressBar(props: Props) {
  return (
    <div className="progbar-container">
      {Array.from({ length: props.steps }, (_, index) => (
        <div
          key={index}
          className={
            props.filled <= index
              ? "progbar-step"
              : "progbar-step progbar-step-filled"
          }
        ></div>
      ))}
    </div>
  );
}
