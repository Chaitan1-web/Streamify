import { StreamChat } from "stream-chat";
import "dotenv/config";

const apiKey = process.env.STREAM_API_KEY;
const apiSecret = process.env.STREAM_API_SECRET;

let streamClient = null;

if (!apiKey || !apiSecret) {
	console.error("Stream API key or secret is missing. Check STREAM_API_KEY/STREAM_API_SECRET env vars.");
} else {
	streamClient = StreamChat.getInstance(apiKey, apiSecret);
}

export const upsertStreamUser = async (userData) => {
	try {
		if (!streamClient) throw new Error("Stream client not initialized");
		await streamClient.upsertUsers([userData]);
		return userData;
	} catch (error) {
		console.error("Error upserting Stream user:", error);
		throw error;
	}
};

export const generateStreamToken = (userId) => {
	try {
		if (!streamClient) throw new Error("Stream client not initialized");
		// ensure userId is a string
		const userIdStr = userId.toString();
		return streamClient.createToken(userIdStr);
	} catch (error) {
		console.error("Error generating Stream token:", error);
		throw error;
	}
};
