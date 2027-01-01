---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aee46f0447c32196047d2b69ff6f73d8ccceb317f0ec698b83867726c9d9fa85
title: Create Flexcard Event Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnianalytics_create_flexcard_ext_event_types_std.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_create_flexcard_ext_event_types_std.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8ba9e55b9c94780a0611553decd5d0023d101409605ec50bc62760b16efe721
description: External Tracking Event Types arrange Flexcard data in the format that a third-party analytics provider expects. The steps in this task are for Google Analytics Ecommerce.
products:
  - Omnistudio
release: "264"
---
# Create Flexcard Event Types

External Tracking Event Types arrange Flexcard data in the format that a third-party analytics provider expects. The steps in this task are for Google Analytics Ecommerce.

Unlike Omniscripts, which have configurable Messaging Framework data, Flexcards have default external tracking payloads for their events. However, you can alter the default payloads by using External Tracking Event Types.

The External Tracking Event Type for the example Flexcard maps this default payload to the Google Analytics Ecommerce format for a `view_promotion` event.

1. From Setup, in the Quick Find box, enter omni.
2. Expand **OmniAnalytics** and click **External Tracking Event Types**.
3. Click **New**.
4. For the **External Tracking Configuration**, select **GoogleAnalyticsTest**.
5. For the **Component Type**, select **Flexcard**.
6. Click in the **Name** text box and select **UI Action**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    You can select a Name from the list or enter a custom name. If you enter a custom name, this name isn't added to the Name list next time you create an Event Type. You must enter it each time.
7. Review the default contents of the Payload Template text area. This JSON structure is the default external tracking payload for the selected or custom Flexcard event. The only merge fields you can use are the merge fields in the default payload.
    
    This JSON structure is the default payload for a `UI Action` event:
    
    ```
    {
        "ActionContainerId": "%ActionContainerId%",
        "ActionContainerComponent": "%ActionContainerComponent%",
        "InstanceIdentifier": "%InstanceIdentifier%",
        "ActionContainerGlobalKey": "%ActionContainerGlobalKey%",
        "ActionElementType": "%ActionElementType%",
        "TrackingCategory": "%TrackingCategory%",
        "RequestUrl": "%RequestUrl%",
        "BusinessEvent": "%BusinessEvent%",
        "BusinessCategory": "%BusinessCategory%",
        "ActionElementName": "%ActionElementName%",
        "ActionElementLabel": "%ActionElementLabel%",
        "ActionTargetType": "%ActionTargetType%",
        "ActionTargetName": "%ActionTargetName%"
    }
    ```
8. Remove the entire contents of the Payload Template text area and replace it with this JSON code:
    
    ```
    {
      "event": "view_promotion",
      "ecommerce": {
        "promotion_name": "%BusinessEvent%",
        "items": [
          {
            "item_name": "%BusinessEvent%"
          }
        ]
      }
    }
    ```
    
    This payload specifies literal values and uses the `%BusinessEvent%` merge field from the default payload.
9. Save your changes.
    
    The new External Tracking Event Type is added to the list.

After you create Flexcard Event Types, optionally [Create Inclusion Rules for Event Types](https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_inclusion_rule_std.htm&release=264.0.0&type=5 "Add an Inclusion Rule to an External Tracking Event Type to determine whether the event is sent to a third-party analytics vendor.") or skip ahead to [Connect the Tracking Group and External Tracking Configuration](https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_tracking_group_external_analytics_std.htm&release=264.0.0&type=5 "You can edit a Tracking Group to send its data to a third-party analytics provider without changing the components that the group includes.").