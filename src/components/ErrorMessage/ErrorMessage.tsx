import "./ErrorMessage.scss";

interface Props {
  message: string;
}

const ErrorMessage = ({ message }: Props) => {
  return <div className="error">{message}</div>;
};

export default ErrorMessage;