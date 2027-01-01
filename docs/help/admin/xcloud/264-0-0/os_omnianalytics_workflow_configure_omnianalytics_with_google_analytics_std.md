---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f4e372e94874d5db1d0c6818658f8cc843dbf640ff220d0e9e9a277af7a5fb2
title: Configure OmniAnalytics with Google Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnianalytics_workflow_configure_omnianalytics_with_google_analytics_std.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_workflow_configure_omnianalytics_with_google_analytics_std.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24b88f28efc1fdc89395fda305108aa2a8bc24d1e98979a490398fb6c681dab6
description: OmniAnalytics tracks user interactions with Omniscripts and Flexcards by integrating with Google Analytics 4 (GA4) and Google Tag Manager.
products:
  - Omnistudio
release: "264"
---
# Configure OmniAnalytics with Google Analytics

OmniAnalytics tracks user interactions with Omniscripts and Flexcards by integrating with Google Analytics 4 (GA4) and Google Tag Manager.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

Example Omniscript and Flexcard

The tasks in this workflow use two examples to illustrate the setup:

- A Omniscript representing a smartphone purchasing process.
- A Flexcard that redirects users to the Google website.

These examples communicate with GA4 by using the [Google Tag Manager Ecommerce APIs](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce?client_type=gtm).

If you're familiar with Google Analytics and don't need the examples, make sure your Omniscripts meet these criteria, then skip to step 5.

- Enable Tracking is checked in the Omniscript Setup.
- The Omniscript includes JSON data for Google Analytics and Google Tag Manager. In **Setup** or **Step Properties**, expand **Messaging Framework** and add your message key value pairs.

Before You Begin

- Complete [Configure Internal OmniAnalytics](https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_workflow_configure_internal_std.htm&release=264.0.0&type=5 "OmniAnalytics can track user interactions with Omniscripts and Flexcards without the use of a third-party analytics provider."). You must create an Internal Tracking Group first to enable underlying metadata tracking.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note The step "Add Tracked Components to a Lightning App Page" is optional if you are only tracking events by using Google Analytics in Experience Cloud. This step is mandatory only if you want to view tracking data within the Salesforce Internal OmniAnalytics dashboard.
- [Create Google Analytics Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_create_google_analytics_trusted_sites_std.htm&release=264.0.0&type=5 "For OmniAnalytics and Google Analytics to communicate, your Salesforce org must trust the Google Analytics websites."). Make sure that your Salesforce org allows communication with Google domains.

To ensure Google Analytics captures Omniscript and Flexcard events, configure Tracking Groups in sequence:

1. Configure an Internal Tracking Group: This registers the components for tracking within the Omnistudio framework.
2. Configure the Google Analytics Tracking Group: Link your registered components to your Google destination.
3. Set up Google Accounts: Create your accounts and properties at [analytics.google.com](https://analytics.google.com) and [tagmanager.google.com](https://tagmanager.google.com/).
4. Map JSON Data: Complete [Adding Ecommerce Data to the Example Omniscript for OmniAnalytics](https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_workflow_google_data_example_omniscript_and_flexcard_std.htm&release=264.0.0&type=5 "Google Tag Manager Ecommerce requires specific kinds of data. You must add this data to the Messaging Framework Omniscript properties. When the Omniscript runs, it sends this data to Google Analytics.") to align your data with the standard Google Analytics Ecommerce schema.
5. Finalise Connections: Complete [Setting Up Third-Party Tracking and Event Types](https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_workflow_configure_external_std.htm&release=264.0.0&type=5 "An External Tracking Definition specifies a third-party analytics account and tag manager that the OmniAnalytics tracking data is sent to. External Tracking Event Types specify data formats for specific events."). Define which specific interactions (example, StepLoad or ExtractAction) trigger a hit to Google.
    
    If you're an Experience Cloud user, make sure that the Google Analytics Tracking Group is active to enable external data flow.