---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e42fc8af2e63f1c637398998537bf691ab85bd898b6ad2541472e1c9fd1b130
title: Cards Framework Event Tracking (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_cards_framework_event_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_cards_framework_event_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29465690084407b0e1ce0713463f6e74735b38fff24e8f10bd3a35ae37b99592
description: For the managed package runtime, the Vlocity Tracking Service is an event-tracking service that can capture details about how Vlocity users interact with the Cards Framework.
products:
  - Omnistudio
release: "264"
---
# Cards Framework Event Tracking (Managed Package)

For the managed package runtime, the Vlocity Tracking Service is an event-tracking service that can capture details about how Vlocity users interact with the Cards Framework.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- **[Preview Event Tracking in the Cards Designer (Omnistudio for Managed Packages) (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_preview_event_tracking_in_the_cards_designervlocity.htm&release=264.0.0&type=5)**  
    For the managed package runtime, typically, administrators who are tracing Cards Framework triggers want to track only runtime events. The Cards Framework includes a `Track.CardPreview` trigger for Card Designer Preview tracking entries, which you can disable to screen out preview events.
- **[Event Tracking Data for Cards Framework (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_event_tracking_data_for_cards_framework.htm&release=264.0.0&type=5)**  
    For the managed package runtime, for the Cards Framework, events tracked are OmniAnalytics Card Events, initTracking, initCardFramework, initLayout, selectCard, performAction, trackField, and Resolution.