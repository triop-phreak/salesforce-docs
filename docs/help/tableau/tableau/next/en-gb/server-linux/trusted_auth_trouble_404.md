---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1bc53f76d2ccc038ebfe1c0f10b072324a52a38b29b1ce02d8e5e17c6f8bfef
title: HTTP 404 - File Not Found
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 667646dfd27692dbd24d1e180e7a3c2a51f688d6e5bb53dccc53a9a35a6267e2
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Skip to main content](#main-content)

# HTTP 404 - File Not Found

You may receive this error if your program code references a Tableau Server URL that does not exist. For example, your web server may construct an invalid URL that cannot be found when the webpage tries to retrieve it.

Another cause for this error is if you did not enter the trusted web servers as specified in [Add Trusted IP Addresses or Host Names to Tableau Server](https://help.tableau.com/v0.0/server-linux/en-gb/trusted_auth_trustIP.htm). If you have already entered the trusted web servers, verify that the IP addresses or host names are correct.