---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3767a1f855b8997803be6a9620a54646fc60c8f4e39cba2dd1dc5f69f6190084
title: HTTP 404 - File Not Found
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3079f439f8d499259ee003db82d50d49cdc1151c9e790724881bd32c2ff16454
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Skip to main content](#main-content)

# HTTP 404 - File Not Found

You may receive this error if your program code references a Tableau Server URL that does not exist. For example, your web server may construct an invalid URL that cannot be found when the webpage tries to retrieve it.

Another cause for this error is if you did not enter the trusted web servers as specified in [Add Trusted IP Addresses or Host Names to Tableau Server](https://help.tableau.com/v0.0/server/en-us/trusted_auth_trustIP.htm). If you have already entered the trusted web servers, verify that the IP addresses or host names are correct.