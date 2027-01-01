---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70ec259a83360e7b8596a7f6533a244a1177b020f02efc7fc1c6ed1f6f20dd39
title: Actionable Vehicle Telematics Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_aeodesign_orchestrations_for_actionable_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_aeodesign_orchestrations_for_actionable_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e90e27ccb413523283195071c918ca04c08555f77910a3822e050209b3fab1c3
description: Design actionable event orchestrations for critical vehicle events by setting up event types, subtypes, and execution procedures. Use predefined context definitions and their variables in an execution procedure, or extend the definitions to create additional nodes based on the event data attributes shared by your telematics provider.
products:
  - Automotive
release: "264"
---
# Actionable Vehicle Telematics Records

Design actionable event orchestrations for critical vehicle events by setting up event types, subtypes, and execution procedures. Use predefined context definitions and their variables in an execution procedure, or extend the definitions to create additional nodes based on the event data attributes shared by your telematics provider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

- **[Create Event Types for Vehicle Faults and Maintenance Events](https://help.salesforce.com/s/articleView?id=ind.auto_aeo_designcreate_event_types_and_subtypes.htm&release=264.0.0&type=5)**  
    Define the types and subtypes of vehicle telematics events that trigger orchestrations in Automotive Cloud. For example, create a Technical Faults event type with subtypes like Engine Overheating, Transmission Failure, or Oil Leak. Or create a Maintenance event type with subtypes like Scheduled Service Due or Tire Rotation Needed. Event types help the orchestration framework match incoming vehicle faults to the correct automated response workflow.