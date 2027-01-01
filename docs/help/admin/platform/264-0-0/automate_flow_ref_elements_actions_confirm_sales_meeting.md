---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f60549efd20f93e5426933d4ba1e87862d603400067314d08f8f12755f83ad6f
title: Confirm Sales Meeting Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_elements_actions_confirm_sales_meeting.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_confirm_sales_meeting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f772178a87c8eaecfd27542489652f8bafdb27b005a31b0b65a68670c12b6a56
description: Confirms a selected meeting time from a list of available time slots. Inbox is required to use this action. This action is available in flows running API version 66.0 and later.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Confirm Sales Meeting Action

Confirms a selected meeting time from a list of available time slots. Inbox is required to use this action. This action is available in flows running API version 66.0 and later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action panel, search for Confirm Sales Meeting, and then select **Confirm Sales Meeting**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

 
| Field | Description |
| --- | --- |
| **Meeting Request ID** | Required. The ID of the meeting request associated with a generated time slot request. |
| **Meeting Time** | Required. The meeting time in epoch milliseconds corresponding to the selected start time. |

## Store Output Values

 
| Field | Description |
| --- | --- |
| **Error Code** | The error code returned by the Confirm Sales Meeting action. |
| **Error Message** | The error message returned by the Confirm Sales Meeting action. |
| **Meeting Status** | The status of the meeting scheduling attempt. |

## Usage

The Confirm Sales Meeting action is primarily used with Sales Cloud. This action requires Inbox to be enabled. All flows are supported, including screen flows, schedule-triggered flows, and record-triggered flows.