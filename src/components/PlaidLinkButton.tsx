// components/PlaidLinkButton.tsx
import { usePlaidLink } from 'react-plaid-link';
import { useEffect } from 'react';

const PlaidLinkButton = () => {
  const onSuccess = async (public_token: string) => {
    await fetch("http://localhost:8000/api/set_access_token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ public_token })
    });
    alert("Success! Now fetch holdings.");
  };

  const config = {
    token: "", // fetched below
    onSuccess,
  };

  const { open, ready } = usePlaidLink(config);

  // Fetch link token
  useEffect(() => {
    fetch("http://localhost:8000/api/create_link_token")
      .then(res => res.json())
      .then(data => {
        config.token = data.link_token;
      });
  }, []);

  return <button onClick={() => open()} disabled={!ready}>Connect Investment Account</button>;
};

export default PlaidLinkButton;
