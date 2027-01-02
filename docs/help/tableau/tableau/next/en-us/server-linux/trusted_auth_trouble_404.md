---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da5a1301a4dd1c3794f203ac977ddf1f5f132c03adfd8dd1f3680a9bcea88e99
title: HTTP 404 - File Not Found
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e831b0c534391d60fddde5aaea85d7ca423c01c3defdc0944fb0838fc66a3dc0
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Skip to main content](#main-content)

# HTTP 404 - File Not Found

You may receive this error if your program code references a Tableau Server URL that does not exist. For example, your web server may construct an invalid URL that cannot be found when the webpage tries to retrieve it.

Another cause for this error is if you did not enter the trusted web servers as specified in [Add Trusted IP Addresses or Host Names to Tableau Server](https://help.tableau.com/v0.0/server-linux/en-us/trusted_auth_trustIP.htm). If you have already entered the trusted web servers, verify that the IP addresses or host names are correct.