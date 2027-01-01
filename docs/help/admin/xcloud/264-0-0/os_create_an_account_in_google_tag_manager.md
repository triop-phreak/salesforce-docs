---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d66d4852976381b78383e1ef593823186c4500c99b02a7037c1e8bdcc695098
title: Create an Account in Google Tag Manager (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_an_account_in_google_tag_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_account_in_google_tag_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12514a2b00c29751b849eb9930fa7f6ab11227d1a1ef58f374e48fba7d823600
description: For the managed package runtime, though related to Google Analytics, Google Tag Manager is a separate application that requires a separate account.
products:
  - Omnistudio
release: "264"
---
# Create an Account in Google Tag Manager (Managed Package)

For the managed package runtime, though related to Google Analytics, Google Tag Manager is a separate application that requires a separate account.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to [tagmanager.google.com](https://tagmanager.google.com/) and click **Create Account**.
2. Type an **Account Name** of your choice.
3. For the **Container name**, enter www.google.com.
    
    For this example, you won't have a production URL, so the URL doesn't matter.
4. Click **Web**, then click **Create**.
5. In the Google Tag Manager Terms of Service Agreement window, check the **I also accept...** box and click **Yes**.
6. In the Install Google Tag Manager pop-up window, copy the Google Tag Manager ID. It is in the format `GTM-XXXXXXX`. You will need it when you [Workflow for Creating a Tracking Configuration and Adding Event Types (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_creating_a_tracking_configuration_and_adding_event_types.htm&release=264.0.0&type=5 "For the managed package runtime, a Vlocity Web Tracking Configuration specifies a third-party tag manager and account to which to send tracking data. Vlocity Web Tracking Event Types specify data formats for specific events. In the workflow example, Event Types pass Omniscript data to Google Analytics.").
    
    ![Install Google Tag Manager pop-up window with the Google Tag Manager ID and the surrounding text.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/gtmid.png)
    
    You don't need to copy the code because Vlocity OmniAnalytics embeds the code for you.
7. Click **OK** to dismiss the Install Google Tag Manager window.

What’s next: [Create a Google Analytics Tracking ID Variable in Google Tag Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_google_analytics_tracking_id_variable_in_google_tag_manager.htm&release=264.0.0&type=5 "For the managed package runtime, creating this variable lets you specify the Tracking ID once and then reference it in multiple places.")