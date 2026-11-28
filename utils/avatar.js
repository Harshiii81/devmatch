
// Returns a GitHub avatar URL for a given GitHub username.
function getGithubAvatarUrl(username) {
  if (!username || typeof username !== 'string') {
    return null;
  }

  const cleanUsername = username.trim();

  if (!/^[a-zA-Z0-9-]+$/.test(cleanUsername)) {
    return null;
  }

  return `https://github.com/${encodeURIComponent(cleanUsername)}.png`;
}

module.exports = {
  getGithubAvatarUrl
};
