---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7eb9f100d9098415ad577c8ea27acfe9c749abdc090d584faecbd1c251295e71
title: Adding Ecommerce Data to the Example Omniscript for OmniAnalytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnianalytics_workflow_google_data_example_omniscript_and_flexcard_std.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_workflow_google_data_example_omniscript_and_flexcard_std.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 372ad0965290f187acffcf345f10f825789599b60fe62c41af342c54eeff939b
description: Google Tag Manager Ecommerce requires specific kinds of data. You must add this data to the Messaging Framework Omniscript properties. When the Omniscript runs, it sends this data to Google Analytics.
products:
  - Omnistudio
release: "264"
---
# Adding Ecommerce Data to the Example Omniscript for OmniAnalytics

Google Tag Manager Ecommerce requires specific kinds of data. You must add this data to the Messaging Framework Omniscript properties. When the Omniscript runs, it sends this data to Google Analytics.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note Flexcards send a default payload to the Google Tag Manager. For details, see [Create Flexcard Event Types](https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_create_flexcard_ext_event_types_std.htm&release=264.0.0&type=5 "External Tracking Event Types arrange Flexcard data in the format that a third-party analytics provider expects. The steps in this task are for Google Analytics Ecommerce.").

The example Omniscript and Flexcard communicate with Google Analytics 4 by using the [Google Tag Manager Ecommerce APIs](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce?client_type=gtm). For simplicity, and unlike a production Omniscript, the example Omniscript uses hard-coded data.

After you add Google Tag Manager data to the example Omniscript, return to the parent workflow and perform the [Setting Up Third-Party Tracking and Event Types](https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_workflow_configure_external_std.htm&release=264.0.0&type=5 "An External Tracking Definition specifies a third-party analytics account and tag manager that the OmniAnalytics tracking data is sent to. External Tracking Event Types specify data formats for specific events.").

- **[Add Google Tag Manager Data to the Example Omniscript Setup](https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_add_gtm_data_omniscript_setup_std.htm&release=264.0.0&type=5)**  
    The Messaging Framework of the Script Setup stores the complete list of product impressions that’s sent to Google Analytics Ecommerce and the Google Tag Manager.
- **[Add Google Tag Manager Data to the Example Omniscript Steps](https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_add_gtm_data_omniscript_steps_std.htm&release=264.0.0&type=5)**  
    The Messaging Framework of each step stores the product data that’s sent to Google Analytics Ecommerce and the Google Tag Manager.