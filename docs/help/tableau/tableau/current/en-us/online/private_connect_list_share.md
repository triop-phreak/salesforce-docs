---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51c8865d556717f6c8f0d14f99083490ffa1aa45aa365fe0fa134b00e78c402c
title: List and Share Outbound Private Connections
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/private_connect_list_share.md
canonical_url: https://help.tableau.com/current/online/en-us/private_connect_list_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aebdfa67564d9ad1651b7b516c17073637981225899e37604ae67f5a327bcd62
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

![A cloud administrator's table of private connections](/tableau/current/en-us/online/en-us/Img/private_connect_cloud_admin_private_connection_table.png)

The list of private connections in TCM Settings includes all private connections, regardless of state or site assignment. AWS private connections are listed under AWS Connections, and Azure private connections are listed under Azure Connections.

If you can't see the Private Connect tab, talk to your Tableau account manager and confirm you are using Tableau Cloud with the Tableau Enterprise edition, the Tableau Cloud+ edition, or the Tableau+ Bundle, and your site is licensed for Private Connect. For licensing details, see [Private Connect](https://help.tableau.com/current/online/en-us/license_product_keys.htm#private-connect-licensing).

## Site Administrator

As a site administrator, see useable private connections using the Private Connect tab in site Settings:

1. Log in to your Tableau Cloud site.
2. Go to Settings.
3. Select the Private Connect tab.

![A site administrator's table of private connections](/tableau/current/en-us/online/en-us/Img/private_connect_site_admin_private_connection_table.png)

If you can't see the Private Connect tab, or the list of private connections looks inaccurate or incomplete, talk to your cloud administrator.

## Share a Private Connection with Creators

Creators need the private connection's Connection Address for connecting to the AWS-hosted or Azure-hosted data. Cloud administrators and site administrators get the Connection Address from the private connections table and give it to creators or the group that supports them. The full address is often truncated due to length, so the safest method to copy the Connection Address is to use the Actions menu (...):

1. Find the private connection in the list of private connections.
2. Select Copy Connection Address in the Actions menu (...) to copy the full Connection Address to your clipboard.
3. Share the connection address with Creators.
    
    **Note:** Share the connection address as-is. Do not add `https://` or any other elements to the address.

In workbook and data source connection dialogs, creators enter the private connection's Connection Address like any other server name. Creators fill in the other connection dialog fields (for example, port, database name, or authentication) the same as the regular, non-private version of the connection.