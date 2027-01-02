---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb76974fdae29b684c9ae6fb275e282ed8a11794e0e392f9344ba8c0f802f0fd
title: HTTP 401 - Not Authorised
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/current/server/en-gb/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0013fae98f96602388d3f2888419b7e45f2d8f9e8773c476d8db90be29ba0604
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[Skip to main content](#main-content)

# HTTP 401 - Not Authorised

If you receive a **401 - Not Authorized error**, it could be for one of the following reasons: 

- You may have configured Tableau Server to use Active Directory with SSPI. If your web server uses SSPI, you do not need to set up trusted authentication. You can embed views and your users will have access to them as long as they are licensed Tableau server users and members of your Active Directory. For more information, see [tsm authentication sspi <commands>](https://help.tableau.com/current/server/en-gb/cli_authentication_tsm.htm#TSMSspi).
    
    **Note:** SSPI can only be configured on Tableau Server for Windows.
- Or a **302- Redirect error** after you have deployed Tableau Server, then it's likely the trusted ticket code you have written to construct the URL for the client has not been updated to account for the two-part ticket URL format. For more information, see [Get a Ticket from Tableau Server](https://help.tableau.com/current/server/en-gb/trusted_auth_webrequ.htm).