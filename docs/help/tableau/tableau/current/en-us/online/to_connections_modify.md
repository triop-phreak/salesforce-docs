---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 724763628dc5e91b941f3a4761baff352ece152f93dc78339b2c80f6d41b488e
title: Edit Connections on Tableau Cloud
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/to_connections_modify.md
canonical_url: https://help.tableau.com/current/online/en-us/to_connections_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de3b6eba6b67b4f1b27807bda065be1679860663f4e778400b7b8b894ab8bb78
description: Edit published data source connection information on Tableau Cloud.
---
[Skip to main content](#main-content)

# Edit Connections on Tableau Cloud

Administrators and data source owners can manage a published data source's connection information. The connection information describes the data source, its owner, and how to access the data. You can embed database credentials in the connection to allow users to access the data directly or to enable scheduled refreshes for extracts. Alternatively, you can set the connection so that users are prompted to sign in. You can also change the server name for cloud-based data.

The data source owner or a site administrator can manage this information directly on the site. For example, you can update tags or change the data source owner, without having to republish the data source.

1. On the site that has the data source you want to modify, open the Explore page, then filter to show All Data Sources.
    
    ![Explore filtered to data sources](/tableau/current/en-us/online/en-us/Img/connections1.png)
    
    If there are a large number of data sources, use filters to narrow the list.
    
    ![Filter options](/tableau/current/en-us/online/en-us/Img/connection_filter.png)
2. Select the check box next to the data source you want to update, and on the Actions menu, select Edit Connection.
    
    **Note:** To edit the connection type of extract refreshes for online schedules to use Tableau Cloud instead of Bridge, see [Change the connection type of a refresh to use Tableau Cloud](https://help.tableau.com/current/online/en-us/to_sync_signout_unlink.htm#use_cloud).
3. Update the connection information and click Save.
    
    For connections that support using saved credentials to refresh the data, see [Refresh Data Using Saved Credentials](https://help.tableau.com/current/online/en-us/to_fresh_data_saved_credentials.htm).
    
    **Note**: The Test connection button doesn't support Bridge connections. As an alternative to testing your connection with this button, consider running a manual refresh to test the connection instead. For more information about running a manual refresh, see [Start a Refresh Task Manually](https://help.tableau.com/current/online/en-us/to_refresh_extract_manual.htm).
4. Refresh the Data Connections page (press F5 or Ctrl+R) for your changes to take effect.