---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b33fae5cafe589df465ffbb57b5e3fe10dab2e0e8ae99e474c2a89cbf74fa145
title: Create the Omniscript Event Types (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_the_omniscript_event_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_omniscript_event_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d00cc4cf35115de5b2d468f2fee19281879f8a96924908a7e1629fc43523e87e
description: For the managed package runtime, the Omniscript Event Types arrange Omniscript data in the format that Google Analytics Ecommerce expects.
products:
  - Omnistudio
release: "264"
---
# Create the Omniscript Event Types (Managed Package)

For the managed package runtime, the Omniscript Event Types arrange Omniscript data in the format that Google Analytics Ecommerce expects.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. In the Vlocity Web Tracking Event Types heading, click **New**.
2. For the **Component Type**, select **Omniscript**.
3. Click in the **Event Name** field and select **OS Invoke** from the list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    You can select an **Event Name** from the list or type a custom name. If you specify a custom name, this name is not added to the **Event Name** list next time you create an Event Type. You must specify it each time.
4. Remove the entire contents of the **Event Payload** text area and replace it with this JSON code:
    
    ```
    {
      "ecommerce": {
        "currencyCode": "USD",
        "impressions": "%impressions%"
      }
    }
    ```
    
    Note that the `%impressions%` merge field here references the JSON structure assigned to the `impressions` key in the [example Omniscript's Script Setup](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_adding_ecommerce_data_to_the_example_omniscript_and_card.htm&release=264.0.0&type=5 "For the managed package runtime, Google Analytics Ecommerce requires specific kinds of data. You must add this data to the Messaging Framework Omniscript properties and the Flexcard Custom Fields. Then when the Omniscript runs and the Flexcard is used, they send this data to Google Analytics.").
5. Click **Save**. The new Vlocity Web Tracking Event Type page opens.
6. Go back to the Vlocity Web Tracking Configurations tab and click GoogleAnalyticsTest.
7. In the Vlocity Web Tracking Event Types heading, click **New** again.
8. For the **Component Type**, select **Omniscript**.
9. Click in the **Event Name** field and select **OS Step Load** from the list.
10. Remove the entire contents of the **Event Payload** text area and replace it with this JSON code:
    
    ```
    {
      "event": "%eventName%",
      "ecommerce": {
        "%eventAction%": {
          "products": "%productDetails%",
          "actionField": {
            "step": "%checkoutStep%",
            "option": "%ElementName%",
            "id": "%transactionId%",
            "affiliation": "%affiliation%",
            "revenue": "%revenue%",
            "tax": "%tax%",
            "shipping": "%shipping%",
            "quantity": "%quantity%",
            "list": "%list%",
            "coupon": "%couponCode%"
          }
        }
      }
    }
    ```
    
    Note that the extensive use of merge fields lets you use the same payload format for every step in the Omniscript.
11. Click **Save**.

What’s next: [Create the Card Event Type (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_card_event_type.htm&release=264.0.0&type=5 "For the managed package runtime, the Card Event Type arranges Card data in the format that Google Analytics Ecommerce expects.").