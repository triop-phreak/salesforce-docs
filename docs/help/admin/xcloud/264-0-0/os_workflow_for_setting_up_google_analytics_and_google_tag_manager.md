---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf6f76e882ced263e1d9592a363b5be44d560f213218b021b098d5bf731732c7
title: Workflow for Setting Up Google Analytics and Google Tag Manager (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_workflow_for_setting_up_google_analytics_and_google_tag_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_setting_up_google_analytics_and_google_tag_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9387928cd3906829cf5bd96f2abaacb4a80d26c952c44a42abc697d92c9ca31e
description: For the managed package runtime, you can configure Vlocity OmniAnalytics to send data to Google Analytics with Enhanced Ecommerce. To do so, you must prepare Google Analytics and Google Tag Manager to receive the data. You must configure an account, property, and view in Google Analytics, then configure variables, triggers, and tags in Google Tag Manager.
products:
  - Omnistudio
release: "264"
---
# Workflow for Setting Up Google Analytics and Google Tag Manager (Managed Package)

For the managed package runtime, you can configure Vlocity OmniAnalytics to send data to Google Analytics with Enhanced Ecommerce. To do so, you must prepare Google Analytics and Google Tag Manager to receive the data. You must configure an account, property, and view in Google Analytics, then configure variables, triggers, and tags in Google Tag Manager.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

If you are following the parent workflow example, all of the following tasks are required. Your analytics project will probably require very similar steps.

1. [Create an Account and Property in Google Analytics (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_account_and_property_in_google_analytics.htm&release=264.0.0&type=5 "For the managed package runtime, the first step when you set up Google Analytics is to create an account and a property. The property contains metadata for the account.").
2. [Create a View in Google Analytics (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_view_in_google_analytics.htm&release=264.0.0&type=5 "For the managed package runtime, creating a view lets you enable Ecommerce settings and define checkout steps for the example Omniscript.").
3. [Create an Account in Google Tag Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_account_in_google_tag_manager.htm&release=264.0.0&type=5 "For the managed package runtime, though related to Google Analytics, Google Tag Manager is a separate application that requires a separate account.").
4. [Create a Google Analytics Tracking ID Variable in Google Tag Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_google_analytics_tracking_id_variable_in_google_tag_manager.htm&release=264.0.0&type=5 "For the managed package runtime, creating this variable lets you specify the Tracking ID once and then reference it in multiple places.").
5. [Create Data Layer Variables in Google Tag Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_data_layer_variables_in_google_tag_manager.htm&release=264.0.0&type=5 "For the managed package runtime, creating data layer variables lets you create fewer and more versatile event tags.").
6. [Create Triggers in Google Tag Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_triggers_in_google_tag_manager.htm&release=264.0.0&type=5 "For the managed package runtime, triggers define when tags are invoked.").
7. [Create the Page View Tag in Google Tag Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_page_view_tag_in_google_tag_manager.htm&release=264.0.0&type=5 "For the managed package runtime, the Page View Tag is invoked every time a tracked page is loaded.").
8. [Create the Event Tag in Google Tag Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_event_tag_in_google_tag_manager.htm&release=264.0.0&type=5 "For the managed package runtime, the Event Tag is invoked every time an event occurs in a tracked page.").

What’s next: After you have set up Google Analytics and Google Tag Manager, the next step in the parent workflow is to [Workflow for Adding Ecommerce Data to the Example Omniscript and Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_adding_ecommerce_data_to_the_example_omniscript_and_card.htm&release=264.0.0&type=5 "For the managed package runtime, Google Analytics Ecommerce requires specific kinds of data. You must add this data to the Messaging Framework Omniscript properties and the Flexcard Custom Fields. Then when the Omniscript runs and the Flexcard is used, they send this data to Google Analytics.").

- **[Create an Account and Property in Google Analytics (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_account_and_property_in_google_analytics.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the first step when you set up Google Analytics is to create an account and a property. The property contains metadata for the account.
- **[Create a View in Google Analytics (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_view_in_google_analytics.htm&release=264.0.0&type=5)**  
    For the managed package runtime, creating a view lets you enable Ecommerce settings and define checkout steps for the example Omniscript.
- **[Create an Account in Google Tag Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_account_in_google_tag_manager.htm&release=264.0.0&type=5)**  
    For the managed package runtime, though related to Google Analytics, Google Tag Manager is a separate application that requires a separate account.
- **[Create a Google Analytics Tracking ID Variable in Google Tag Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_google_analytics_tracking_id_variable_in_google_tag_manager.htm&release=264.0.0&type=5)**  
    For the managed package runtime, creating this variable lets you specify the Tracking ID once and then reference it in multiple places.
- **[Create Data Layer Variables in Google Tag Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_data_layer_variables_in_google_tag_manager.htm&release=264.0.0&type=5)**  
    For the managed package runtime, creating data layer variables lets you create fewer and more versatile event tags.
- **[Create Triggers in Google Tag Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_triggers_in_google_tag_manager.htm&release=264.0.0&type=5)**  
    For the managed package runtime, triggers define when tags are invoked.
- **[Create the Page View Tag in Google Tag Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_page_view_tag_in_google_tag_manager.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Page View Tag is invoked every time a tracked page is loaded.
- **[Create the Event Tag in Google Tag Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_event_tag_in_google_tag_manager.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Event Tag is invoked every time an event occurs in a tracked page.