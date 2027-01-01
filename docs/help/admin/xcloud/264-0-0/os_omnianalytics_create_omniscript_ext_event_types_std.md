---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16dbdc4cf0b2e251271ab5de315ded8de5f7cbc6b21860f31b264fe647cb3f3e
title: Create Omniscript Event Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnianalytics_create_omniscript_ext_event_types_std.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_create_omniscript_ext_event_types_std.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64d79140dd2120f03541e086c2fe959879ab7fce2dccba6421c3f6f04acea5d6
description: External Tracking Event Types arrange Omniscript data in the format that a third-party analytics provider expects. The steps in this task are for Google Analytics and Google Tag Manager Ecommerce.
products:
  - Omnistudio
release: "264"
---
# Create Omniscript Event Types

External Tracking Event Types arrange Omniscript data in the format that a third-party analytics provider expects. The steps in this task are for Google Analytics and Google Tag Manager Ecommerce.

1. From Setup, in the Quick Find box, enter omni.
2. Expand **OmniAnalytics** and click **External Tracking Event Types**.
3. Click **New**.
4. For the External Tracking Configuration, select **GoogleAnalyticsTest**.
5. For the Component Type, select **Omniscript**.
6. Click in the **Name** text box and select **OS Invoke**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    You can select a name from the list or enter a custom name. If you enter a custom name, this name isn’t added to the Name list next time you create an Event Type. You must enter the custom name each time.
7. Remove the entire contents of the Payload Template text area and replace it with this JSON code:
    
    ```
    {
      "event": "%eventAction%",
      "ecommerce": {
        "currency": "USD",
        "value": 0,
        "items": "%products%"
      }
    }
    ```
    
    The `%products%` merge field here references the JSON structure assigned to the `products` key in the example Omniscript's Setup.
8. Save your changes.
    
    The new External Tracking Event Type is added to the list.
9. Click **New** again.
10. For the External Tracking Configuration, select **GoogleAnalyticsTest**.
11. For the Component Type, select **Omniscript**.
12. Click in the **Name** text box and select **OS Step Load**.
13. Remove the entire contents of the Payload Template text area and replace it with this JSON code:
    
    ```
    {
      "event": "%eventAction%",
      "ecommerce": {
        "currency": "USD",
        "transaction_id": "%transID%",
        "value": 699,
        "items": "%products%"
      }
    }
    ```
    
    With merge fields, you can use the same payload format for every step in the Omniscript.
14. Save your changes.
    
    The new External Tracking Event Type is added to the list.

After you create Omniscript Event Types, [Create Flexcard Event Types](https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_create_flexcard_ext_event_types_std.htm&release=264.0.0&type=5 "External Tracking Event Types arrange Flexcard data in the format that a third-party analytics provider expects. The steps in this task are for Google Analytics Ecommerce.").