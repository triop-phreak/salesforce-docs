---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 492e6aef979d6e8668521546c355000db8033d714e52180049d53b71d4f8c856
title: Enable Tracking on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_enable_tracking_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_enable_tracking_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3615b515ac76716a2627f959d490fbf80ea768d8183d27b5e1a25ba35ea726ff
description: For the managed package runtime, enable user interaction tracking from a Flexcard action or child Flexcard element to publish tracked data with OmniAnalytics. The tracking feature sends tracked information from the Flexcard element to the Vlocity Tracking Service, which is then published by OmniAnalytics.
products:
  - Omnistudio
release: "264"
---
# Enable Tracking on a Flexcard (Managed Package)

For the managed package runtime, enable user interaction tracking from a Flexcard action or child Flexcard element to publish tracked data with OmniAnalytics. The tracking feature sends tracked information from the Flexcard element to the Vlocity Tracking Service, which is then published by OmniAnalytics.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For more information, see [Tracking Service in Omnistudio for Managed Packages (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_tracking_service.htm&release=264.0.0&type=5 "For the managed package runtime, the Tracking Service in Omnistudio for Managed Packages is an event-tracking service that captures details of actions that users perform. You can use the service to track any type of event. For example, you can track the time it takes to complete the steps in an Omniscript to identify process improvements.") and [OmniAnalytics for Managed Packages Overview (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_omnianalytics_overview.htm&release=264.0.0&type=5 "For the managed package runtime, using OmniAnalytics, you can track user interactions to answer questions such as which advertisements get the most responses and how many users who begin a purchasing process complete it. OmniAnalytics can track user interactions with LWC Omniscripts and Flexcards with or without a third-party system such as Google Analytics.").

Parent and Child Flexcards track the Card Load, Card Unload, and State Load events. The Action tracks the UI Action event.

By default, the **Enable Tracking** feature is enabled on a Flexcard that is not a Child Flexcard. For example, on a parent Flexcard which has a Child Flexcard embedded, tracking is enabled on the parent by default.

To track events on a Child Flexcard, you must enable the **Enable Tracking** feature, which is disabled by default. To enable tracking on all nested Child Flexcards, you must enable the tracking feature on all parent Flexcards.

On the Action element, the **Enable Tracking** feature is enabled by default. When disabled, the UI Action event is not fired. Action click tracking is independent of Child Flexcard tracking.

1. In the Flexcard Designer, select an action on the canvas or drag a supported element, such as Action, into a state on the canvas.
2. In the Properties panel, if the **Enable Tracking** feature is disabled, click to enable.

What’s next: Track custom data. See [Track Custom Data on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_track_custom_data_on_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, track custom data to publish with OmniAnalytics. The tracked information is sent from the Flexcard element to the Vlocity Tracking Service which is then published by OmniAnalytics.").