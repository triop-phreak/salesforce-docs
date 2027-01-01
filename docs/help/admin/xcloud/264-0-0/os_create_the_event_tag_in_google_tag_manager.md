---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6b14528f7412d9111a09fd308f063fe1eab5c6f6b2911314c463ad88f9887bf
title: Create the Event Tag in Google Tag Manager (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_the_event_tag_in_google_tag_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_event_tag_in_google_tag_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6b45b40eaea6ce781ce16f2317cdf07b6ce4f8eb7631814113406ac334d8e50
description: For the managed package runtime, the Event Tag is invoked every time an event occurs in a tracked page.
products:
  - Omnistudio
release: "264"
---
# Create the Event Tag in Google Tag Manager (Managed Package)

For the managed package runtime, the Event Tag is invoked every time an event occurs in a tracked page.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For additional related scenarios, see [Google Analytics events](https://support.google.com/tagmanager/answer/6106716?hl=en).

1. From the Google Tag Manager account page, click **Tags** | **New**.
2. Edit the tag name at the top of the page to read Ecommerce Common Event Tag.
3. Click **Tag Configuration** and choose **Google Analytics - Universal Analytics** as the type.
4. Set **Track Type** to **Event**.
5. For the **Category**, **Action**, **Label**, and **Value**, click the **+** icon to the right of the field and select the corresponding data layer variable you created.
6. For **Google Analytics Settings**, select the **Google Analytics Variable** you created.
7. Check the box labeled **Enable overriding settings in this tag**.
8. If your browser is Google Chrome, add a cookieFlags setting:
    
    1. Expand **More Settings**, then expand **Fields to Set**.
    2. Click **Add Field**.
    3. For the **Field Name**, type cookieFlags.
    4. For the **Value**, type SameSite=None;Secure.
9. Click **Triggering** and select the **Product Click Trigger** you created.
10. Add all the remaining triggers you created for these exercises except **gtm.load Trigger**.
11. Click **Save**, then click **Submit**.
12. Enter a **Version Name** of your choice and click **Publish**.

What’s next: This is the last task in the current workflow. For the next task in the parent workflow, see [Workflow for Adding Ecommerce Data to the Example Omniscript and Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_adding_ecommerce_data_to_the_example_omniscript_and_card.htm&release=264.0.0&type=5 "For the managed package runtime, Google Analytics Ecommerce requires specific kinds of data. You must add this data to the Messaging Framework Omniscript properties and the Flexcard Custom Fields. Then when the Omniscript runs and the Flexcard is used, they send this data to Google Analytics.").