---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ef373776ef7e6fa982e77878c57849c7518c93641ef6e1b426729f4162c1b3c
title: HTTP 404 - File Not Found
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 823d56b0bcfeaeb5308cdd0c3dac213f136c4c6d9a92e950bd3d89b925d491cf
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Skip to main content](#main-content)

# HTTP 404 - File Not Found

You may receive this error if your program code references a Tableau Server URL that does not exist. For example, your web server may construct an invalid URL that cannot be found when the webpage tries to retrieve it.

Another cause for this error is if you did not enter the trusted web servers as specified in [Add Trusted IP Addresses or Host Names to Tableau Server](https://help.tableau.com/current/server-linux/en-gb/trusted_auth_trustIP.htm). If you have already entered the trusted web servers, verify that the IP addresses or host names are correct.