export default {
  "*.{css,json}": "prettier --write",
  "*.mdx": [
    // `mint format` takes no file arguments and formats the whole project,
    // so run it once (the function ignores the file list).
    () => "mint format",
  ],
};
