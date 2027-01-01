---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4cfdc7b60c3b6d08ef9c84699ca2456021a9da7f5c299da1875528d68e0c0e4
title: Workflow for Adding Ecommerce Data to the Example Omniscript and Card (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_workflow_for_adding_ecommerce_data_to_the_example_omniscript_and_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_adding_ecommerce_data_to_the_example_omniscript_and_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 392fa83bfcb049f703413daf8b9619fcb7da7e48df1307c23816dce285d55f14
description: For the managed package runtime, Google Analytics Ecommerce requires specific kinds of data. You must add this data to the Messaging Framework Omniscript properties and the Flexcard Custom Fields. Then when the Omniscript runs and the Flexcard is used, they send this data to Google Analytics.
products:
  - Omnistudio
release: "264"
---
# Workflow for Adding Ecommerce Data to the Example Omniscript and Card (Managed Package)

For the managed package runtime, Google Analytics Ecommerce requires specific kinds of data. You must add this data to the Messaging Framework Omniscript properties and the Flexcard Custom Fields. Then when the Omniscript runs and the Flexcard is used, they send this data to Google Analytics.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For simplicity, and unlike a production Omniscript, the example Omniscript uses hard-coded data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

The old and new Omniscript Designers behave differently when you add key/value pairs with blank values. In the old designer, you can leave a value blank and still add more key/value pairs. In the new designer, leaving a value blank deactivates the **Add New Key/Value Pair** link. In the old designer, a blank value appears in the JSON code as empty quotes. In the new designer, it appears as `null`.

1. [Add Data to the Script Setup (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_data_to_the_script_setup.htm&release=264.0.0&type=5 "For the managed package runtime, the Messaging Framework of the Script Setup stores the master list of product impressions sent to Google Analytics Ecommerce.").
2. [Add Data to the Select Device Step (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_data_to_the_select_device_step.htm&release=264.0.0&type=5 "For the managed package runtime, the Messaging Framework of the Select Device step stores the master list of product impressions sent to Google Analytics Ecommerce.").
3. [Add Data to the View Quote and View Cart Steps (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_data_to_the_view_quote_and_view_cart_steps.htm&release=264.0.0&type=5 "For the managed package runtime, the Messaging Framework of the View Quote and View Cart steps stores the data format for the selected device. For the example, only the DeviceName is a merge field. The remaining values are hard-coded.").
4. [Add Data to the Review Cart and Shipping Address Steps (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_data_to_the_review_cart_and_shipping_address_steps.htm&release=264.0.0&type=5 "For the managed package runtime, the Messaging Framework of the Review Cart and Shipping Address steps stores the data format for the selected device. For the example, only the DeviceName is a merge field. The remaining values are hard-coded.").
5. [Add Data to the Provide Payment Step (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_data_to_the_provide_payment_step.htm&release=264.0.0&type=5 "For the managed package runtime, the Messaging Framework of the Provide Payment step stores the data format for the selected device. For the example, only the DeviceName is a merge field. The remaining values are hard-coded.").
6. [Add Data to the Generate Receipt Step (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_data_to_the_generate_receipt_step.htm&release=264.0.0&type=5 "For the managed package runtime, the Messaging Framework of the Generate Receipt step stores the data format for the selected device. For the example, only the DeviceName is a merge field. The remaining values are hard-coded.").
7. [Add a Business Event to the Example Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_business_event_to_the_example_card.htm&release=264.0.0&type=5 "For the managed package runtime, you can't define complex JSON structures in a Flexcard. However, you can specify key/value pairs in Setup in the Custom Fields section. After creating the tracking configuration and adding event types, you can use merge fields to add the values to a complex JSON structure.").

What’s next: After you have added Google Analytics data to the example Omniscript and Flexcard, the next step in the parent workflow is to [Workflow for Creating a Tracking Configuration and Adding Event Types (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_creating_a_tracking_configuration_and_adding_event_types.htm&release=264.0.0&type=5 "For the managed package runtime, a Vlocity Web Tracking Configuration specifies a third-party tag manager and account to which to send tracking data. Vlocity Web Tracking Event Types specify data formats for specific events. In the workflow example, Event Types pass Omniscript data to Google Analytics.").

- **[Add Data to the Script Setup (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_data_to_the_script_setup.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Messaging Framework of the Script Setup stores the master list of product impressions sent to Google Analytics Ecommerce.
- **[Add Data to the Select Device Step (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_data_to_the_select_device_step.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Messaging Framework of the Select Device step stores the master list of product impressions sent to Google Analytics Ecommerce.
- **[Add Data to the View Quote and View Cart Steps (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_data_to_the_view_quote_and_view_cart_steps.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Messaging Framework of the View Quote and View Cart steps stores the data format for the selected device. For the example, only the DeviceName is a merge field. The remaining values are hard-coded.
- **[Add Data to the Review Cart and Shipping Address Steps (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_data_to_the_review_cart_and_shipping_address_steps.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Messaging Framework of the Review Cart and Shipping Address steps stores the data format for the selected device. For the example, only the DeviceName is a merge field. The remaining values are hard-coded.
- **[Add Data to the Provide Payment Step (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_data_to_the_provide_payment_step.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Messaging Framework of the Provide Payment step stores the data format for the selected device. For the example, only the DeviceName is a merge field. The remaining values are hard-coded.
- **[Add Data to the Generate Receipt Step (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_data_to_the_generate_receipt_step.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Messaging Framework of the Generate Receipt step stores the data format for the selected device. For the example, only the DeviceName is a merge field. The remaining values are hard-coded.
- **[Add a Business Event to the Example Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_business_event_to_the_example_card.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can't define complex JSON structures in a Flexcard. However, you can specify key/value pairs in Setup in the Custom Fields section. After creating the tracking configuration and adding event types, you can use merge fields to add the values to a complex JSON structure.