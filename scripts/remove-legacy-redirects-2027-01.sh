#!/bin/sh
# Removes the redirects for the old /trustees/ and /contact/ addresses
# (about 2027-01-22). Run from the site folder:
#   sh scripts/remove-legacy-redirects-2027-01.sh
# Every such redirect is a line in a page's front matter ending in "# legacy-redirect-2027-01".
grep -rl '# legacy-redirect-2027-01' content | xargs -r sed -i '/# legacy-redirect-2027-01$/d'
echo "Done. Check with: git diff --stat   and   hugo --gc"
