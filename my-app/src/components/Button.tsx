import "./Button.css";

type ButtonProps = {
	lable: string;
	onClick: () => void;
}

const Button = (props: ButtonProps) => {
	return (
		<button
			className="custom-button"
			onClick={props.onClick}
		>
			{props.lable}
		</button>
	);
}

export default Button;
