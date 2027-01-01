---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e121917e0787a6237d9f3e2fab816f7edafb8437e748799ed48a2573cf9334b
title: Create a Google Analytics Tracking ID Variable in Google Tag Manager (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_google_analytics_tracking_id_variable_in_google_tag_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_google_analytics_tracking_id_variable_in_google_tag_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 139c36ee8e51b99cc1c0f8c784944e8222e22b42c5f31af474ca3b472a92a9e1
description: For the managed package runtime, creating this variable lets you specify the Tracking ID once and then reference it in multiple places.
products:
  - Omnistudio
release: "264"
---
# Create a Google Analytics Tracking ID Variable in Google Tag Manager (Managed Package)

For the managed package runtime, creating this variable lets you specify the Tracking ID once and then reference it in multiple places.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From the Google Tag Manager account page, click **Variables**.
2. Under **User-Defined Variables**, click **New**.
3. Change the variable name at the top of the page from **Untitled Variable** to Google Analytics Variable.
4. Click **Variable Configuration** and choose **Google Analytics Settings** as the type.
5. Paste the Tracking ID that you copied previously into the **Tracking ID** field.
6. Expand **More Settings** and **Ecommerce**, and check the **Enable Enhanced Ecommerce Features** and **Use Data Layer** boxes.
7. Click **Save**.

What’s next: [Create Data Layer Variables in Google Tag Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_data_layer_variables_in_google_tag_manager.htm&release=264.0.0&type=5 "For the managed package runtime, creating data layer variables lets you create fewer and more versatile event tags.").