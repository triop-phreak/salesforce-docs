---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 25ecb7f9faabf389a7193ff4db051d3c73d8443ab44f33f9f9328932e8523fe5
title: List and Share Outbound Private Connections
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/online/private_connect_list_share.md
canonical_url: https://help.tableau.com/v0.0/online/en-gb/private_connect_list_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e230652a4c3c247d6630e7bbf445ceff49caf28e14d7c8bb67f41e3f182692a
description: List and share private connections with creators in Tableau Cloud.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# List and Share Outbound Private Connections

## Cloud Administrator

As a cloud administrator, see all private connections using the Private Connect tab in Tableau Cloud Manager (TCM) Settings:

- Log in to Tableau Cloud Manager (TCM).
- Go to Settings.
- Select the Private Connect tab.

![A cloud administrator's table of private connections](/tableau/next/en-gb/online/en-gb/Img/private_connect_cloud_admin_private_connection_table.png)

The list of private connections in TCM Settings includes all private connections, regardless of state or site assignment.

If you can't see the Private Connect tab, talk to your Tableau account manager and confirm you are using Tableau Cloud with an Enterprise or Tableau+ licence edition, and that you have at least one Private Connect endpoint add-on licence.

## Site Administrator

As a site administrator, see usable private connections using the Private Connect tab in site Settings:

1. Log in to your Tableau Cloud site.
2. Go to Settings.
3. Select the Private Connect tab.

![A site administrator's table of private connections](/tableau/next/en-gb/online/en-gb/Img/private_connect_site_admin_private_connection_table.png)

If you can't see the Private Connect tab, or the list of private connections looks inaccurate or incomplete, talk to your cloud administrator.

## Share a Private Connection with Creators

Creators need the private connection's Connection Address for connecting to the AWS-hosted data. Cloud administrators and site administrators get the Connection Address from the private connections table and give it to creators or the group that supports them. The full address is often truncated due to length, and the easiest way to copy the Connection Address is to use the Actions menu (...):

1. Find the private connection in the list of private connections.
2. Select Copy Connection Address in the Actions menu (...) to copy the full Connection Address to your clipboard.
3. Share the connection address with Creators.
    
    **Note:** Share the connection address as-is. Do not add `https://` or any other elements to the address.

In workbook and data source connection dialogs, creators enter the private connection's Connection Address like any other server name. Creators fill in the other connection dialog fields (for example, port, database name or authentication) as they would with the regular, non-private version of the connection.