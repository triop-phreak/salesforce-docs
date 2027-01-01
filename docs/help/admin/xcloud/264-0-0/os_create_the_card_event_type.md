---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93d89e973eec37a71a237cec8b251d6b3ad3770c907d52d9345d8e7b10dcc128
title: Create the Card Event Type (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_the_card_event_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_card_event_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6caed4a8f5f40d47b59f01077f6ce9cd7ac67463f328bb1d571b1bd845622609
description: For the managed package runtime, the Card Event Type arranges Card data in the format that Google Analytics Ecommerce expects.
products:
  - Omnistudio
release: "264"
---
# Create the Card Event Type (Managed Package)

For the managed package runtime, the Card Event Type arranges Card data in the format that Google Analytics Ecommerce expects.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go back to the Vlocity Web Tracking Configurations tab and click GoogleAnalyticsTest.
2. In the Vlocity Web Tracking Event Types heading, click **New** again.
3. For the **Component Type**, select **Card**.
4. Click in the **Event Name** field and select **UI Action** from the list.
5. Remove the entire contents of the **Event Payload** text area and replace it with this JSON code:
    
    ```
    {
      "event": "promotionClick",
      "ecommerce": {
        "promoClick": {
          "promotions": [
            {
              "name": "%BusinessEvent%"
            }
          ]
        }
      }
    }
    ```
6. Click **Save**.

What’s next: This is the last task in the current workflow. For the next task in the parent workflow, see [Edit the Vlocity Tracking Group for Google Analytics (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_edit_the_vlocity_tracking_group_for_google_analytics.htm&release=264.0.0&type=5 "For the managed package runtime, you can edit a Vlocity Tracking Group to send its data to Google Analytics without changing the components it includes.").