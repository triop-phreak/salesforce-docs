---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5331025c9460132ee9aa035e096e4417ad6c3d76c94d45d02e0c9452b4d9c15
title: Access Sites Directly from Connected Clients
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/to_connected_clients.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/to_connected_clients.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a332185dc8ec4eed243f6efd2f66fce3f86005f86b7f2eff1be16f5c5b59e70
description: Manage direct access to sites from connected Tableau clients.
---
[Skip to main content](#main-content)

# Access Sites from Connected Clients

By default, Tableau Server allows users to access a site directly from a Tableau _client_. It allows this access after the user provides credentials the first time they sign-in from the client. A client in this case is a Tableau application or service that can exchange information with Tableau Server. Examples of Tableau clients include Tableau Desktop, Tableau Prep Builder and Tableau Mobile.

Tableau Server establishes a _connected client_ by creating a secure refresh token that uniquely identifies a user when the user signs in from the client.