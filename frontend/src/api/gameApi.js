import { httpJson } from './http.js'

/**
 * Fetch random word pair for the game
 * @param {string} token - Auth token
 * @param {number[]} excludeIds - IDs of pairs already used
 */
export async function fetchWords(token, excludeIds = []) {
    const excludeParam = excludeIds.length > 0 ? `?exclude=${excludeIds.join(',')}` : ''
    return httpJson(`/api/words${excludeParam}`, { token })
}

export const leaderboard = {
    get: (token) => httpJson('/api/leaderboard', { method: 'GET', token }),
    post: (score, token) => httpJson('/api/leaderboard', {
        method: 'POST',
        token,
        body: { score }
    })
}
