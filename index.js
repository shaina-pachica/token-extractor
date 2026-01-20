import "dotenv/config"
import { google } from 'googleapis';

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI;

const oauth2Client = new google.auth.OAuth2(
  CLIENT_ID,
  CLIENT_SECRET,
  REDIRECT_URI
);

const authUrl = oauth2Client.generateAuthUrl({
  access_type: 'offline', // REQUIRED for refresh token
  prompt: 'consent',      // REQUIRED to force refresh token
  scope: [
    'https://www.googleapis.com/auth/gmail.send',
  ],
});

console.log('Authorize this app by visiting:\n', authUrl);

