#!/bin/sh
# Publishes dist/ to the main branch, which GitHub Pages serves.
# Source code lives on the "source" branch.
set -e
cd "$(dirname "$0")"
export GIT_INDEX_FILE="$(git rev-parse --absolute-git-dir)/deploy-index"
rm -f "$GIT_INDEX_FILE"
git --work-tree=dist add -A -f .
tree=$(git write-tree)
rm -f "$GIT_INDEX_FILE"
parent=$(git rev-parse -q --verify refs/heads/main || true)
commit=$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "Deploy site")
git update-ref refs/heads/main "$commit"
