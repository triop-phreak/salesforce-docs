---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 626d020d300e9855acbad335d1b39bc5bb61737bace1831ee41c3f65e5089fa0
title: View the Vlocity Tracking Entry Records (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_view_the_vlocity_tracking_entry_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_view_the_vlocity_tracking_entry_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05f02cc6298989680f5253d118de86fc386dd295ae6b06cc7fbe82a2983fa64c
description: For the managed package runtime, you can view tracking data in Vlocity Tracking Entry records by creating a custom tab, filtering the list of records, then copying the Data field contents into a JSON formatter.
products:
  - Omnistudio
release: "264"
---
# View the Vlocity Tracking Entry Records (Managed Package)

For the managed package runtime, you can view tracking data in Vlocity Tracking Entry records by creating a custom tab, filtering the list of records, then copying the Data field contents into a JSON formatter.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Looking at individual records isn't the most common way to view Vlocity Tracking Entry data. However, it's important to understand the data structure before viewing it in other ways, such as in Reports.

1. In Setup, in the **Quick Find** box, type tab, then select **Tabs**.
2. Click **New**.
3. From the **Object** drop-down list, select **Vlocity Tracking Entry**.
4. Click the **Tab Style** field and select any style you like.
5. Click **Next** twice, then click **Save**.
6. Click the App Launcher, type entries in the Search field, then click **Vlocity Tracking Entries**.
7. On the Vlocity Tracking Entries page, type AnalyticsTest in the Search field and press the Enter or Return key. This applies a filter so only records generated for the AnalyticsTest tracking group are listed.
8. Click a record, for example one of the OS Step Load records. Note that the JSON code in the Data field isn't very readable.
9. Copy all the text in the Data field and paste it into a JSON formatter such as [JSON Editor Online](http://jsoneditoronline.org/). The data looks something like this:
    
    ```
    {
      "ReadyTimeMilliseconds": 1597094419816,
      "StartTimeMilliseconds": 1597094419805,
      "Timestamp": "2020-08-10T21:20:19.919Z",
      "TrackingVersion": "109",
      "TrackingGroupName": "AnalyticsTest",
      "TrackingGroupId": "a1l6g000001M9ULAA0",
      "ActionContainerComponent": "Omniscript",
      "Name": "OS Step Load",
      "OmniUserSessionId": "a1q6g000000J6rBAAS",
      "Resume": false,
      "LoadDuration": 11,
      "StartTime": 1597094419805,
      "ReadyTime": 1597094419816,
      "TrackingCategory": "UI",
      "TrackingService": "OmniScript",
      "OmniScriptContextId": "",
      "ActionElementType": "Step",
      "OmniEleType": "Step",
      "ActionElementName": "Generate Receipt",
      "OmniEleName": "Generate Receipt",
      "StepSequence": 7,
      "BusinessEvent": "",
      "BusinessCategory": "",
      "ActionElementLabel": "Order Receipt",
      "productDetails": "Apple iPhone 8",
      "affiliation": "",
      "revenue": "",
      "tax": "",
      "shipping": "",
      "quantity": "",
      "list": "",
      "couponCode": "",
      "account": "Omni-Analytics",
      "OmniScriptTypeSubTypeLang": "Documentation_OmniAnalytics_English",
      "ActionContainerVersion": 1,
      "ActionContainerLanguage": "English",
      "ActionContainerSubType": "OmniAnalytics",
      "ActionContainerType": "Documentation",
      "ComponentId": "a2H6g000000BeGEEA0",
      "ActionContainerId": "a2H6g000000BeGEEA0",
      "InstanceIdentifier": "719d825f-df62-454a-948e-9098c3dbc5bf"
    }
    ```
    
    For more details about these records, see [Vlocity OmniAnalytics Event Tracking (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_omnianalytics_event_tracking.htm&release=264.0.0&type=5 "For the managed package runtime, OmniAnalytics tracking data is stored in the VlocityTrackingEntry__c object. Some data is tracked for all event types of all OmniAnalytics components: Flexcards, Omniscripts, and Integration Procedures.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    If you set the OmniAnalyticsTrackAsEvent setting to `true`, Vlocity Tracking Event records receive the same JSON data in their Data fields. See [Enable OmniAnalytics and Store Tracking Data (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnianalytics_and_store_tracking_data.htm&release=264.0.0&type=5 "For the managed package runtime, to enable OmniAnalytics, you must first allocate space in the VlocityMetadata partition of the Platform Cache. Then you must configure custom settings that determine whether OmniAnalytics is enabled and whether OmniAnalytics data is stored in VlocityTrackingEntry__c object records, VlocityTrackingEvent__e platform events, or both.").
10. Experiment with looking at data for other types of records, such as OS Invoke, Card Load, State Load, and UI Action.

What’s next: After you have viewed data in Vlocity Tracking Entry records, the next task is to [Create a Report Using Vlocity Tracking Entry Data (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_report_using_vlocity_tracking_entry_data.htm&release=264.0.0&type=5 "For the managed package runtime, you can create a report of Vlocity Tracking Entry record data and filter it by Vlocity Tracking Group.").