---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf50489b5bc89749307f3199673e89828e467cbe1267ac30f679278e47261a4e
title: HTTP 404 - File Not Found
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: decba5c25b82cd30ef7d0fb55378aa5c55273aedc38a397f4f186777b28f7858
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Skip to main content](#main-content)

# HTTP 404 - File Not Found

You may receive this error if your program code references a Tableau Server URL that does not exist. For example, your web server may construct an invalid URL that cannot be found when the webpage tries to retrieve it.

Another cause for this error is if you did not enter the trusted web servers as specified in [Add Trusted IP Addresses or Host Names to Tableau Server](https://help.tableau.com/current/server-linux/en-us/trusted_auth_trustIP.htm). If you have already entered the trusted web servers, verify that the IP addresses or host names are correct.