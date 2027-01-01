---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f0c251a4bbd7554819f002c3edfd83729772103589e7668ca44eea6ca2bda42
title: Vlocity Components Event Tracking (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_vlocity_components_event_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_components_event_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf1cdf1c770b6c33139fb22a16d1c8a35db8fec2201c8bd6c211e810ac383dfc
description: For the managed package runtime, tracking data is stored in the VlocityTrackingEntry__c object. Some data, listed here, is tracked for all components and event types. Vlocity OmniAnalytics tracks many additional fields for all of its events. You can also add custom fields to the data being tracked.
products:
  - Omnistudio
release: "264"
---
# Vlocity Components Event Tracking (Managed Package)

For the managed package runtime, tracking data is stored in the `VlocityTrackingEntry__c` object. Some data, listed here, is tracked for all components and event types. Vlocity OmniAnalytics tracks many additional fields for all of its events. You can also add custom fields to the data being tracked.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

If you track a large amount of data, manage space consumption by implementing an archiving policy for the tracking object.

The following data is tracked for all events:

- Tracking Event or Name: Event type, for example StepActionTime or Error
- User Id: User who triggered the event
- Context Id: The value of the Context Id node in the Data JSON
- Data: Data JSON of the tracking call
- Interaction Message
- Salesforce Session Token: Slightly masked Salesforce session token for the user
- Customer Interaction Token: Unique identifier for events logged for a single session
- Timestamp: Time of the event
- Tracking Service: The service that logged the event
- Vlocity Acuity Resource: Intelligence resource
- Vlocity Interaction: Interaction Id
- Vlocity Interaction Token: Unique token used as an identifier to associate events logged for a single session.