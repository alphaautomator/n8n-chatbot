import { useState, useEffect } from 'react';
import '@n8n/chat/style.css';
import { createChat } from '@n8n/chat';

export const App = () => {
	const [webhookUrl, setWebhookUrl] = useState('');
	const [isSubmitted, setIsSubmitted] = useState(false);
	const [chatInstance, setChatInstance] = useState(null);

	useEffect(() => {
		// Initialize chat when webhook URL is submitted
		if (isSubmitted && webhookUrl) {
			// Clean up previous chat instance if it exists
			if (chatInstance) {
				// The chat instance doesn't have a destroy method, so we'll just create a new one
			}

			const chat = createChat({
				webhookUrl: webhookUrl
			});
			
			setChatInstance(chat);
		}
	}, [isSubmitted, webhookUrl]);

	const handleSubmit = (e) => {
		e.preventDefault();
		if (webhookUrl.trim()) {
			setIsSubmitted(true);
		}
	};

	const handleReset = () => {
		setIsSubmitted(false);
		setWebhookUrl('');
		setChatInstance(null);
	};

	if (!isSubmitted) {
		return (
			<div className="container">
				<div className="card">
					<h1>History Chatbot</h1>
					<p className="subtitle">Enter your n8n webhook URL to start chatting</p>
					
					<form onSubmit={handleSubmit}>
						<input
							type="url"
							placeholder="https://your-n8n-instance.app.n8n.cloud/webhook/..."
							value={webhookUrl}
							onChange={(e) => setWebhookUrl(e.target.value)}
							required
							className="webhook-input"
						/>
						<button type="submit" className="submit-button">
							Start Chat
						</button>
					</form>

					<div className="info">
						<h3>How to get your webhook URL:</h3>
						<ol>
							<li>Create a workflow in n8n</li>
							<li>Add a "Webhook" trigger node</li>
							<li>Add a "Chat" node and configure it</li>
							<li>Copy the production webhook URL</li>
							<li>Paste it above and start chatting!</li>
						</ol>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="chat-container">
			<button onClick={handleReset} className="reset-button">
				Change Webhook URL
			</button>
		</div>
	);
};
