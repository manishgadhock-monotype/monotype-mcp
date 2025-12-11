import { decrypt as decryptFontBridge } from './decryptFontBridge.js';
import { decryptCookie } from './decryptCookie.js';

/**
 * Decrypts a token to extract profileId and globalCustomerId
 * @param {string} token - The encrypted token
 * @returns {Object|null} Object with profileId and globalCustomerId, or null if decryption fails
 */
export function decryptToken(token) {
    if (!token || token === '') {
        return null;
    }

    try {
        // Step 1: Decrypt the token using FontBridge decryption
        const decryptedValue = decryptFontBridge(token);
        
        if (!decryptedValue || decryptedValue === '') {
            return null;
        }

        // Step 2: Split by '=' and get the cookie (index [1])
        const parts = decryptedValue.split('=');
        if (parts.length < 2) {
            throw new Error('Decrypted token does not contain cookie separator');
        }

        const cookie = parts[1];
        if (!cookie || cookie === '') {
            throw new Error('Cookie value is empty');
        }

        const cookieParts = cookie.split(';');
        if (cookieParts.length < 2) {
            throw new Error('Cookie does not contain separator');
        }

        const cookieValue = cookieParts[0];
        if (!cookieValue || cookieValue === '') {
            throw new Error('Cookie value is empty');
        }

        // Step 3: Decrypt the cookie to get profileId and globalCustomerId
        const result = decryptCookie(cookieValue);
        
        if (!result) {
            throw new Error('Cookie decryption failed');
        }

        return result;
    } catch (error) {
        console.error('Token decryption error:', error.message);
        return null;
    }
}

