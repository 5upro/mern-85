type HeaderProps = {
    name: string;
	body?: string;
}

const fruits = ['apple', 'banana', 'orange'];

const Header = (props: HeaderProps) => {
	return(
		<>
			<h1>Header, hello {props.name}</h1>
			<p> {props.body} </p>
			<h2>this is H2</h2>
		</>
	);
}

export default Header;
