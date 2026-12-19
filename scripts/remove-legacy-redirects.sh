#!/bin/sh
# Removes all the old-URL redirects (about 2027-02-19). Run from the site folder:
#   sh scripts/remove-legacy-redirects.sh
# Every redirect is a line in a page's front matter ending in "# legacy-redirect".
grep -rl '# legacy-redirect' content | xargs sed -i '/# legacy-redirect$/d'
echo "Done. Check with: git diff --stat   and   hugo --gc"
