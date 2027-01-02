---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76367de4e9b3342f33d945efb3d822901c4c102498dd6e471c86f6af98cd73aa
title: Stop Keeping Data Fresh Through Bridge
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/online/to_sync_signout_unlink.md
canonical_url: https://help.tableau.com/v0.0/online/en-us/to_sync_signout_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c25fdbc07d813a1858c0f836aa450ac199292b66eaa7826a7d0c9d77699000dd
description: Stop keeping data fresh through Tableau Bridge.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Stop Keeping Data Fresh Through Bridge

You can stop refreshing data through Tableau Bridge when running Bridge schedules.

If you stop using Bridge, views that depend on data sources that rely on Bridge will no longer display data and produce blank pages instead.

Bridge legacy schedules do not support refreshes for virtual connections.

## Change the connection type of a refresh to use Tableau Cloud

By default, Tableau Cloud uses Bridge when a published data source has multiple data connections. Multiple data connection types are data sources that have at least one public cloud connection and one on-premise connection. You can edit the connection type of extract refreshes for Bridge refresh schedules to use Tableau Cloud instead of Bridge.

To change the connection type:

1. From the Connections tab of the data source, click Edit Connection.
    
    ![A data source named World Indicators appears in the data connections list.](/tableau/next/en-us/online/en-us/Img/bridge_network_edit.png)
2. To stop using Bridge for the network connection type, choose **Tableau Cloud**. To use Bridge for the connection type, choose **Private Network**.
    
    **Note**: You must change all data connections related to the data source to the same connection type.
    
    ![The Edit Data Connection dialog box allows you to edit a data connection and choose between Tableau Cloud or a private network.](/tableau/next/en-us/online/en-us/Img/bridge_network_edit_private.png)

## Other articles in this section