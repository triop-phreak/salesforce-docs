---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12f5b9a10aabc9b97f8b510bb1e9c16aef7766d7124fa99d54b402e9850ea72d
title: Create Actionable Event Types and Subtypes for Connected Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_aeo_type_subtype.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_type_subtype.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ede8a6f03bdcae1c1fe9c6ccf66bfb69d87d092d46962b31d7dd57ce20c19ad2
description: To categorize internal and external events for assets, define types and subtypes. Based on an event's type and subtype, an orchestration process is triggered to perform a particular set of actions. For example, Technical Faults can be an event type with multiple subtypes such as Sensor Failure, Battery Issue, or Inadequate Input Power.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Actionable Event Types and Subtypes for Connected Assets

To categorize internal and external events for assets, define types and subtypes. Based on an event's type and subtype, an orchestration process is triggered to perform a particular set of actions. For example, Technical Faults can be an event type with multiple subtypes such as Sensor Failure, Battery Issue, or Inadequate Input Power.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.ca_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Connected Assets features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8158e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8158e67 ">To create event types and subtypes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8158e67 ">Design Actionable Event Orchestration Processes</td>

          </tr>
        </tbody>
      </table>

Work with your integration admin to know more about event types that are shared by the external telematics system. When creating new event types, remember that the event type names must be the same as the event type name in the telematics system because the event type name is a key parameter that matches an event to the required orchestration procedure.

1. Create an actionable event type.
    1. From the App Launcher, find and select **Actionable Event Types**.
    2. Click **New**.
    3. Enter a name such as Operational Safety.
        
        The API name is populated automatically.
    4. Save your changes.
2. Create an actionable event subtype.
    1. Go to the Related tab of an Actionable Event Type record.
    2. From the Actionable Event Subtypes related list, select **New**.
    3. Enter a name such as Power Overload Detection.
        
        The API name is populated automatically.
    4. Save your changes.

Create an actionable event orchestration for a specific event type and subtype combination.