---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e78ac929d3c62d6216cea9d256167c9f33b911027e8e4407990a1b09dd9c685
title: Create the Tracking Configuration (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_the_tracking_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_tracking_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38e1024e04f113e5fc4398fb55048bcf9f2bdb17cbb000f7c59e3701ba3f15df
description: For the managed package runtime, third-party analytics vendors require a Tracking Configuration in addition to a Tracking Group.
products:
  - Omnistudio
release: "264"
---
# Create the Tracking Configuration (Managed Package)

For the managed package runtime, third-party analytics vendors require a Tracking Configuration in addition to a Tracking Group.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. In the Vlocity Web Tracking Configurations tab, click **New**.
2. For the **Name**, enter GoogleAnalyticsTest.
3. For the **Tracking Vendor**, select **Google**.
    
    Under Replacement Values, an `id` key is automatically added.
4. In the value field for the `id` key, paste the Google Tag Manager ID that you copied when you [created the Google Tag Manager account](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_setting_up_google_analytics_and_google_tag_manager.htm&release=264.0.0&type=5 "For the managed package runtime, you can configure Vlocity OmniAnalytics to send data to Google Analytics with Enhanced Ecommerce. To do so, you must prepare Google Analytics and Google Tag Manager to receive the data. You must configure an account, property, and view in Google Analytics, then configure variables, triggers, and tags in Google Tag Manager."). It has the format `GTM-XXXXXXX`.
5. Set the **Type** to **Visualforce Page**.
6. In the **Visualforce Page** field, type VlocityTrackingManager.
7. Click **Save**. The new Vlocity Web Tracking Configuration page opens.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    If you make changes to a Web Tracking Configuration or Event Type, you must close and reopen the browser to refresh the session storage. (Refreshing the browser is not sufficient.)

What’s next: [Create the Omniscript Event Types (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_omniscript_event_types.htm&release=264.0.0&type=5 "For the managed package runtime, the Omniscript Event Types arrange Omniscript data in the format that Google Analytics Ecommerce expects.").