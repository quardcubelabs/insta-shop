@echo off
echo Starting InstaShop App with increased memory allocation...
set NODE_OPTIONS=--max_old_space_size=8192
npx expo start --no-dev --minify 