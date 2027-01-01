---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dfa69a636de1feb08ad63c0f214f5992178888906354a1cf1fcfa000b948f16
title: Tracking Service in Omnistudio for Managed Packages (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_vlocity_tracking_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_tracking_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6046521e8619f4eb15b47a7ac1c19d29463feb57bfeae472415f2ee0a8ad0431
description: For the managed package runtime, the Tracking Service in Omnistudio for Managed Packages is an event-tracking service that captures details of actions that users perform. You can use the service to track any type of event. For example, you can track the time it takes to complete the steps in an Omniscript to identify process improvements.
products:
  - Omnistudio
release: "264"
---
# Tracking Service in Omnistudio for Managed Packages (Managed Package)

For the managed package runtime, the Tracking Service in Omnistudio for Managed Packages is an event-tracking service that captures details of actions that users perform. You can use the service to track any type of event. For example, you can track the time it takes to complete the steps in an Omniscript to identify process improvements.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![First, components such as OmniScripts and Cards send interaction event data in JSON format to the Tracking Service. Second, the Tracking Service parses the data and maps it to fields. Third, the Tracking Service data summarizes interaction events and drives actions based on them. Fourth, Tracking Service data can be sent to external systems.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/vlocityinteractiontracking.png)

The Tracking Service writes data to the Tracking Entry object: `VlocityTrackingEntry__c`. Managed Packages components, including Vlocity Intelligence, OmniAnalytics, Omniscripts, Cards Framework, and Integration Procedures , can call the Tracking Service. The Tracking Entry object contains the custom fields to ensure the service works, and you can add fields to hold additional data you want to track.

The Tracking Service class receives JSON data and writes it to the Tracking Entry object. The class matches JSON keys to Salesforce custom field names and writes the JSON values to the field values. For example, the class writes the value held in the JSON key `ElapsedTime` to the custom field `ElapsedTime__c`.

This diagram shows how an out-of-box Omniscript would use the Tracking Service.

![ElapsedTime and Timestamp data from an OmniScript is tracked through preparation, configuration, and execution phases.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/eventtrackingomniexample.png)

- **[Enable Tracking for Components (Omnistudio for Managed Packages) (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_tracking_for_vlocity_componentsvlocity.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can enable tracking for components by configuring triggers.
- **[Vlocity Components Event Tracking (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_components_event_tracking.htm&release=264.0.0&type=5)**  
    For the managed package runtime, tracking data is stored in the `VlocityTrackingEntry__c` object. Some data, listed here, is tracked for all components and event types. Vlocity OmniAnalytics tracks many additional fields for all of its events. You can also add custom fields to the data being tracked.
- **[Vlocity OmniAnalytics Event Tracking (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_omnianalytics_event_tracking.htm&release=264.0.0&type=5)**  
    For the managed package runtime, OmniAnalytics tracking data is stored in the VlocityTrackingEntry\_\_c object. Some data is tracked for all event types of all OmniAnalytics components: Flexcards, Omniscripts, and Integration Procedures.
- **[Omniscript Event Tracking (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_event_tracking.htm&release=264.0.0&type=5)**  
    For the managed package runtime, for Omniscripts, the following events are tracked. For Outcome events, the user's SaveForLater and Cancel events are logged by default. To configure the value logged for a Done action, set its Outcome property.
- **[Integration Procedure Event Tracking (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_event_tracking.htm&release=264.0.0&type=5)**  
    For the managed package runtime, for Integration Procedures, the following events are tracked. When one Integration Procedure calls another, and you enable tracking only in the calling Integration Procedure, events in the called Integration Procedure are also tracked.
- **[Cards Framework Event Tracking (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_cards_framework_event_tracking.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Vlocity Tracking Service is an event-tracking service that can capture details about how Vlocity users interact with the Cards Framework.
- **[Vlocity Intelligence Event Tracking (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_intelligence_event_tracking.htm&release=264.0.0&type=5)**  
    For the managed package runtime, for Vlocity Intelligence, View, Accept, and Reject events are tracked.
- **[Event Tracking for Custom Fields (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_event_tracking_for_custom_fields.htm&release=264.0.0&type=5)**  
    For the managed package runtime, for Integration Procedures and Omniscripts, you can add your own custom fields to the data stored by the Tracking Service. In Summer '20 and later releases, you can add custom fields to Flexcards as well.
- **[Tracking Session Interaction Id (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_tracking_session_interaction_id.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to associate all the events tracked for a single session, the tracking system logs an Interaction Id that is unique for the session. To provide this Id from an Omniscript or Integration Procedure, add a key/value pair to the Tracking Custom Data field in the Configuration section.
- **[Tracking Data Preprocessor (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_tracking_data_preprocessor.htm&release=264.0.0&type=5)**  
    For the managed package runtime, before the tracking service executes its own logic, it calls any interface implementations named TrackOmniScript or TrackCard, enabling you to preprocess tracking data. For example, this implementation uses the customer ID submitted by an Omniscript to add customer detail to the event data.