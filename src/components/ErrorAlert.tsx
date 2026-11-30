interface ErrorAlertProps {
  messages: string[];
}

export default function ErrorAlert({ messages }: ErrorAlertProps) {
  if (messages.length === 0) return null;
  return (
    <div className="alert alert-error" role="alert">
      {messages.map((message) => (
        <div key={message}>{message}</div>
      ))}
    </div>
  );
}
