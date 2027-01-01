---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0318af5ddad868874a7814d5c8da46bc4f4ce1aeef0ef94ef229edca8a3541ec
title: Connect the Tracking Group and External Tracking Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnianalytics_tracking_group_external_analytics_std.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_tracking_group_external_analytics_std.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10df112e8cd3eb3c3afd586b79170cce185bf70939466f254b8a21cf27b15e7e
description: You can edit a Tracking Group to send its data to a third-party analytics provider without changing the components that the group includes.
products:
  - Omnistudio
release: "264"
---
# Connect the Tracking Group and External Tracking Configuration

You can edit a Tracking Group to send its data to a third-party analytics provider without changing the components that the group includes.

1. From Setup, in the Quick Find box, enter omni.
2. Expand **OmniAnalytics** and click **Tracking Groups**.
3. Click **AnalyticsTest**.
    
    AnalyticsTest is the [Tracking Group that you created](https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_create_tracking_group_and_components_std.htm&release=264.0.0&type=5 "To specify a group of components that you want to track together, create a Tracking Group and add Omniscript and Flexcard components to it."). If you edit this Tracking Group, you can use the [Lightning App Page that you created](https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_edit_lightning_app_page_std.htm&release=264.0.0&type=5 "Users interact with Omniscripts and Flexcards via Lightning App Pages. However, instead of directly adding Omniscripts and Flexcards to pages, you add wrapper components that make the Omniscripts and Flexcards available to OmniAnalytics.").
4. Click **Edit**.
5. Change the Tracking Group Type to **External**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    A specific Omniscript or Flexcard can belong to two Tracking Groups if one is Internal and the other is External.
6. Click in the External Tracking Config Definition text box and select **GoogleAnalyticsTest** from the list.
7. Save your changes.
8. Refresh the browser.