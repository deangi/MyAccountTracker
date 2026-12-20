#!/bin/sh
set -eu

source_dir=/home/deang/myaccounttracker-v3.13
target_dir=/var/www/html
backup_dir=/home/deang/myaccounttracker-v3.12-page-backup-20261220

test "$(id -u)" -eq 0 || { echo 'Run this script with sudo.' >&2; exit 1; }
test -f "$source_dir/MyAccountTracker.html"
test -f "$source_dir/assets/index-a1byhtv-.js"
test -f "$source_dir/assets/index-CAhK70Y5.css"
test -f "$source_dir/assets/syncWorker-D3HixTWD.js"
test -f "$target_dir/MyAccountTracker.html"
test -d "$target_dir/assets"

mkdir -p "$backup_dir"
cp -p "$target_dir/MyAccountTracker.html" "$backup_dir/MyAccountTracker.html"

install -m 644 "$source_dir/assets/index-a1byhtv-.js" "$target_dir/assets/"
install -m 644 "$source_dir/assets/index-CAhK70Y5.css" "$target_dir/assets/"
install -m 644 "$source_dir/assets/syncWorker-D3HixTWD.js" "$target_dir/assets/"
install -m 644 "$source_dir/MyAccountTracker.html" "$target_dir/MyAccountTracker.html.new"
mv -f "$target_dir/MyAccountTracker.html.new" "$target_dir/MyAccountTracker.html"

echo "Deployed MyAccountTracker 3.13. Previous page: $backup_dir/MyAccountTracker.html"
