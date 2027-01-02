---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03c48ef2cf4616190ab3889b35a4d6db5612237f3dbb94cdf3da279465416942
title: Stop Keeping Data Fresh Through Bridge
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/online/to_sync_signout_unlink.md
canonical_url: https://help.tableau.com/v0.0/online/en-gb/to_sync_signout_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b982623bfc1c986dc59149cc7443010640b9a7c3287ae35a69bcaa4e85c02561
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
    
    ![A data source named World Indicators appears in the data connections list.](/tableau/next/en-gb/online/en-gb/Img/bridge_network_edit.png)
2. To stop using Bridge for the network connection type, choose **Tableau Cloud**. To use Bridge for the connection type, choose **Private Network**.
    
    **Note**: You must change all data connections related to the data source to the same connection type.
    
    ![The Edit Data Connection dialog box allows you to edit a data connection and choose between Tableau Cloud or a private network.](/tableau/next/en-gb/online/en-gb/Img/bridge_network_edit_private.png)

## Other articles in this section