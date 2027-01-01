---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7edf90e159ee61e01bb44dd1ad7a9232f26dd4de44d37f9841b3a5a3fc198b9
title: Vlocity OmniAnalytics Event Tracking (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_vlocity_omnianalytics_event_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_omnianalytics_event_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5a7775266611b5e031d05080c34a5fea0d09eb35a5533fa16a2c8fda7c519c5
description: "For the managed package runtime, OmniAnalytics tracking data is stored in the VlocityTrackingEntry__c object. Some data is tracked for all event types of all OmniAnalytics components: Flexcards, Omniscripts, and Integration Procedures."
products:
  - Omnistudio
release: "264"
---
# Vlocity OmniAnalytics Event Tracking (Managed Package)

For the managed package runtime, OmniAnalytics tracking data is stored in the VlocityTrackingEntry\_\_c object. Some data is tracked for all event types of all OmniAnalytics components: Flexcards, Omniscripts, and Integration Procedures.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The following data is tracked for all OmniAnalytics events:

- Action Container Component: Component type, either Flexcard, Omniscript, or Integration Procedure
- Action Container Global Key
- Action Container Name: Name of Flexcard, Omniscript, or Integration Procedure
- Action Container Version
- Action Element Type: Component type or component action type
- Action Target Name: Component referenced by the action
- Action Target Type: Type of component referenced by the action
- Action Target Version
- Business Category: Metadata attribute of the action that categorizes its business purpose
- Business Event: Metadata attribute of the action that categorizes its business purpose
- Name: Event that populated the step, such as Card Load, Card Unload, UI Action, or Mouse Click
- Primary Account: Primary Account to which the event pertains based on the configuration of the parent UI component
- Primary Asset: To which the event pertains
- Primary Case: To which the event pertains
- Primary Contact: To which the event pertains
- Primary Lead: To which the event pertains
- Primary Opportunity: To which the event pertains
- Primary Order: To which the event pertains
- Primary Product: To which the event pertains
- Primary Promotion: To which the event pertains
- Primary Quote: To which the event pertains
- Tracking Category: Either UI or Server
- Tracking Version

The following data is tracked for Test Procedures if the [Add Debugging Data to Test Procedure Event Tracking (Vlocity)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_debugging_data_to_test_procedure_event_trackingvlocity.htm&release=264.0.0&type=5 "For the managed package runtime, when you run a Test Procedure in the Preview tab, JSON data for debugging is included in the Errors/Debug Output pane. To include this debugging data in VlocityTrackingEntry__c object records under the StepDebugInfo JSON node, you can set the value of the OmniAnalyticsTrackingDebug custom setting to True.") custom setting is set to true:

- Error Code
- Error Message
- Error Occurred
- Request Payload
- Response Payload

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

If you track a large amount of data, manage space consumption by implementing an archiving policy for the tracking object.