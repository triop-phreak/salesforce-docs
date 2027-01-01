---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1546cf3f2d1bfa5779d244def94aae2e19add21f9961ed7cd60846599683fc33
title: Create Event Types for Vehicle Faults and Maintenance Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_aeo_designcreate_event_types_and_subtypes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_aeo_designcreate_event_types_and_subtypes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09e74335bfb3640e6b9f30c10e7ae9da98e40318f96b3c14c8f30a4aa1f71b18
description: Define the types and subtypes of vehicle telematics events that trigger orchestrations in Automotive Cloud. For example, create a Technical Faults event type with subtypes like Engine Overheating, Transmission Failure, or Oil Leak. Or create a Maintenance event type with subtypes like Scheduled Service Due or Tire Rotation Needed. Event types help the orchestration framework match incoming vehicle faults to the correct automated response workflow.
products:
  - Automotive
release: "264"
---
# Create Event Types for Vehicle Faults and Maintenance Events

Define the types and subtypes of vehicle telematics events that trigger orchestrations in Automotive Cloud. For example, create a Technical Faults event type with subtypes like Engine Overheating, Transmission Failure, or Oil Leak. Or create a Maintenance event type with subtypes like Scheduled Service Due or Tire Rotation Needed. Event types help the orchestration framework match incoming vehicle faults to the correct automated response workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104779e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104779e63 ">To create event types and subtypes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104779e63 ">Design Actionable Event Orchestration Processes</td>

          </tr>
        </tbody>
      </table>

Work with your integration admin to know more about event types that are shared by the external telematics system for vehicles. When creating new event types, remember that the event type names must be the same as the event type name in the telematics system because the event type name is a key parameter that matches an event to the required orchestration procedure.

1. Create an actionable event type.
    1. From the App Launcher, find and select **Actionable Event Types**.
    2. Click **New**.
    3. Enter a name such as Critical Faults.
        
        The API name is populated automatically.
    4. Save your changes.
2. Create an actionable event subtype.
    1. Go to the Related tab of an Actionable Event Type record.
    2. From the Actionable Event Subtypes related list, select **New**.
    3. Enter a name such as Engine Overheating.
        
        The API name is populated automatically.
    4. Save your changes.

Create an actionable event orchestration for a specific event type and subtype combination.