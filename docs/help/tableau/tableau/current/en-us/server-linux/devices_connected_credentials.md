---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2745f3094f1fbcf45acabc397a911726287cbafef2c5b7196583fbdb19fdc47
title: Disable Automatic Client Authentication
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/devices_connected_credentials.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/devices_connected_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50e49a8a00229103e5ab342a54da3339d3256e4ac0d398ede860933dcf643932
description: Disable automatic client authentication so connected clients and PATs must sign in again.
products:
  - Tableau Server
---
[Skip to main content](#main-content)

# Disable Automatic Client Authentication

After Tableau connected clients (e.g., Tableau Desktop, Tableau Mobile, Tableau Prep Builder, etc.) and personal access tokens (PATs) successfully sign in to Tableau Server, they are automatically authenticated in the future. Both connected client sessions and PATs are managed by refresh tokens.

By default, refresh tokens reset after a year. If a refresh token has not been used in 14 days, then it will expire. As a server administrator, you can change these values by setting the `refresh_token.absolute_expiry_in_seconds` and `refresh_token.idle_expiry_in_seconds` options. See [tsm configuration set Options](https://help.tableau.com/current/server-linux/en-us/cli_configuration-set_tsm.htm).

As a Tableau Server administrator you can also disable automatic authentication for connected clients. In this case, session expiration is solely governed by Tableau Server session behavior, which manages web authoring sessions. See [9\. Verify session lifetime configuration](https://help.tableau.com/current/server-linux/en-us/security_harden.htm#9.). Web authoring sessions are not considered a "connected client," and they do not use refresh tokens.

To immediately disconnect connected clients from Tableau Server and require users to sign in every time they connect:

1. Sign in to Tableau Server as a server administrator.
2. In the site menu, click Manage All Sites, and then click Settings > General.
3. Under Connected Clients, clear the Let clients to automatically connect to Tableau Server check box.
4. Click Save button at the top or bottom of the page.

**Note:** This setting described above only applies to connected clients and does not affect the creation and redemption of PATs.