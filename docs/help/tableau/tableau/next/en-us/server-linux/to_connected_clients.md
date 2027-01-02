---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a131e9d14b269277ea5db41c178a85fe60582879b30a54d089fbf98f536ced4b
title: Access Sites Directly from Connected Clients
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/to_connected_clients.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/to_connected_clients.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe38822023391d0dc610a251775194b4aaf1097892d4cb398226f7139a174de1
description: Manage direct access to sites from connected Tableau clients.
---
[Skip to main content](#main-content)

# Access Sites from Connected Clients

By default, Tableau Server allows users to access a site directly from a Tableau _client_. It allows this access after the user provides credentials the first time they sign-in from the client. A client in this case is a Tableau application or service that can exchange information with Tableau Server. Examples of Tableau clients include Tableau Desktop, Tableau Prep Builder, and Tableau Mobile.

Tableau Server establishes a _connected client_ by creating a secure refresh token that uniquely identifies a user when the user signs in from the client.