---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41315a5602156cbfc13b8fc58270fce5375d87d93a3682a2ab7042ed4821e78c
title: HTTP 401 - Not Authorised
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e15060bd5f203b19c8d6de7992a931cc846031492c62c6d50b19b8debeb2e26c
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[Skip to main content](#main-content)

# HTTP 401 - Not Authorised

If you receive a **401 - Not Authorized error**, it could be for one of the following reasons: 

- You may have configured Tableau Server to use Active Directory with SSPI. If your web server uses SSPI, you do not need to set up trusted authentication. You can embed views and your users will have access to them as long as they are licensed Tableau server users and members of your Active Directory. For more information, see [tsm authentication sspi <commands>](https://help.tableau.com/v0.0/server/en-gb/cli_authentication_tsm.htm#TSMSspi).
    
    **Note:** SSPI can only be configured on Tableau Server for Windows.
- Or a **302- Redirect error** after you have deployed Tableau Server, then it's likely the trusted ticket code you have written to construct the URL for the client has not been updated to account for the two-part ticket URL format. For more information, see [Get a Ticket from Tableau Server](https://help.tableau.com/v0.0/server/en-gb/trusted_auth_webrequ.htm).