---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cf902427dea6f19e9c1b5be161664e568ad7e23216bba87d3e16baa20521a9f
title: "OM Standard: Request and Response Data Storage"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_om_standardrequest_and_response_data_storage_240562.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardrequest_and_response_data_storage_240562.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2992fdd8af33d97f6c2f62703fb636565638a04876535248d31dcf6f452c2bd
description: When a callout's Request and Response fields contain too much data, database performance slows down. To avoid that issue, you can instead have Order Management store request and response data in a big object, somewhere else, or not store it at all.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# OM Standard: Request and Response Data Storage

When a callout's Request and Response fields contain too much data, database performance slows down. To avoid that issue, you can instead have Order Management store request and response data in a big object, somewhere else, or not store it at all.

In release Winter '22 and earlier, Request and Response field information is stored in the Orchestration Item fields. From release Spring '22, you can edit the **OrchestrationItemLog** custom setting to store request and response information in a big object, or turn off storing the data. See [OM Standard: Configure Request and Response Storage in Custom Settings](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardconfigure_request_and_response_storage_in_custom_settings_240602.htm&release=264.0.0&type=5 "The OrchestrationItemLog custom setting sets whether and where orchestration item requests and responses are stored. To reduce load on the database, you can set the custom setting to \"BigObject\" or \"Off\", or set a different value to store the information somewhere else.").

![The Orchestration Item Log section, with the Request and Response fields highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/bigobject_orchitems.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

The "BigObject" and "Off" settings only work if the **OrchestrationMode** custom setting is set to "PlatformEvents". If you've done a new a installation of Spring '22, then "PlatformEvents" is already set by default. Otherwise, you might have to change it. See [High Volume Platform Events (HVPE) for OrchestrationOM Standard: Platform Events for Orchestration](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardplatform_events_for_orchestration_241449.htm&release=264.0.0&type=5 "Starting with the Spring '21 release, new Order Management Standard customers use the PlatformEvents mode by default, instead instead of BatchApex mode. Customers using (or upgrading from) earlier versions have to make a few changes.") and [Order Management Standard: Edit the OrchestrationMode Custom Setting](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardedit_the_orchestrationmode_customsetting_241530.htm&release=264.0.0&type=5 "To switch back and forth between Platform Events mode and Batch Apex mode, you'll edit the OrchestrationMode custom setting. You can change this setting back at any time to stop using platform events. You also must follow the steps in the What's Next section of this page.").

Here's some important information:

- If you've done a new installation of release Spring '22 or later, the OrchestrationItemLog custom setting value is set to "Off" by default, and request and response information isn't stored.
- If you've upgraded to Spring '22, the OrchestrationItemLog custom setting is set to "OrchestrationItem" by default. In this instance, the storing of request and response information remains unchanged from previous versions (and is stored in the Orchestration Item fields, in the Interaction Details section).
- If the OrchestrationItemLog custom setting is set to "BigObject", the information is shown in the Orchestration Item Log. In this instance, the Request and Response fields of the Orchestration Item are blank. These fields continue to show data for earlier Orchestration Items (items created before changing the setting).
- You can store request and response information in a different location by overriding the behavior of the default integration adapter behavior. See the `void persistOrchestrationItemLogs` method in [Methods Included with XOMEnhancedSystemInterface](https://help.salesforce.com/s/articleView?id=ind.comms_t_methods_included_with_xomenhancedsysteminterface_235699.htm&release=264.0.0&type=5 "Order Management comes with the XOMEnhancedSystemInterface adapter. That adapter comes with the methods described here, which you can override to allow custom logic.").