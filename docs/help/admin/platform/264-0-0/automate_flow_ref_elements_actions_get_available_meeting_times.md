---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82753f7a24db33b6ab7b44c41addc9e9652da70c3edca938753b5b993406847e
title: Get Available Meeting Times Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_elements_actions_get_available_meeting_times.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_get_available_meeting_times.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1134792b40de03e185b183eb50dd4b96498a04c253772037c3143bdc98c4479c
description: Retrieves available meeting times for a specified lead, contact, or person account based on the record owner’s schedule. Inbox is required to use this action. This action is available in flows running API version 66.0 and later.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Get Available Meeting Times Action

Retrieves available meeting times for a specified lead, contact, or person account based on the record owner’s schedule. Inbox is required to use this action. This action is available in flows running API version 66.0 and later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action panel, search for Get Available Meeting Times, and then select **Get Available Meeting Times**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

 
| Field | Description |
| --- | --- |
| **Date** | Required. The attendee’s first desired meeting date. |
| **Meeting Description** | Optional. A description for the meeting. |
| **Meeting Name** | Optional. The name of the meeting. |
| **Meetings Per Day** | Required. The maximum number of Meeting times to retrieve per day. |
| **Number Of Meeting Times** | Required. The total number of meeting times to retrieve. |
| **Start Time** | Optional. The attendee’s first desired meeting start time, in UTC and 24-hour HH:MM:SS format. |
| **Target Id** | Required. The ID of the target. It can be a lead ID, contact ID, or the person contact ID for a person account. |
| **Time Zone** | Required. The time zone identifier for the meeting (for example, America/Los\_Angeles). |

## Store Output Values

 
| Field | Description |
| --- | --- |
| **Epoch Times** | The start and end times of the meeting time slots, measured in milliseconds since the Unix epoch (January 1, 1970, 00:00:00 UTC). |
| **Error Code** | The error code when an error occurs. |
| **Error Message** | The error message returned when an error occurs. |
| **Meeting Request Id** | The ID of the meeting request. |
| **Time Slots** | The meeting slot start and end dates and times. |

## Usage

The Get Available Meeting Times action is primarily used with Sales Cloud. This action requires Inbox to be enabled. All flows are supported, including screen flows, schedule-triggered flows, and record-triggered flows.