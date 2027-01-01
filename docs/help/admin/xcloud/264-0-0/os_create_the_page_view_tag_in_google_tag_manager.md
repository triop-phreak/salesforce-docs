---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b32133bc5352cdd8d1277edb162ea80e90fabf18f23589b96696d9121e218203
title: Create the Page View Tag in Google Tag Manager (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_the_page_view_tag_in_google_tag_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_page_view_tag_in_google_tag_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1e667824c6a3eec3b03dc5c779b124068eae2ad940a3b0980964015fca1a37c
description: For the managed package runtime, the Page View Tag is invoked every time a tracked page is loaded.
products:
  - Omnistudio
release: "264"
---
# Create the Page View Tag in Google Tag Manager (Managed Package)

For the managed package runtime, the Page View Tag is invoked every time a tracked page is loaded.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From the Google Tag Manager account page, click **Tags** | **New**.
2. Edit the tag name at the top of the page to read Ecommerce Page View Tag.
3. Click **Tag Configuration** and choose **Google Analytics - Universal Analytics** as the type.
4. Set **Track Type** to **Page View**.
5. For **Google Analytics Settings**, select the **Google Analytics Variable** you created.
6. Check the box labeled **Enable overriding settings in this tag**.
7. If your browser is Google Chrome, add a cookieFlags setting:
    
    1. Expand **More Settings**, then expand **Fields to Set**.
    2. Click **Add Field**.
    3. For the **Field Name**, type cookieFlags.
    4. For the **Value**, type SameSite=None;Secure.
8. Click **Triggering** and select the **All Pages** trigger. This is a standard trigger.
9. Click **+** in **Triggering** and select the **gtm.load Trigger** you created.
10. Click **Save**.

What’s next: [Create the Event Tag in Google Tag Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_event_tag_in_google_tag_manager.htm&release=264.0.0&type=5 "For the managed package runtime, the Event Tag is invoked every time an event occurs in a tracked page.").