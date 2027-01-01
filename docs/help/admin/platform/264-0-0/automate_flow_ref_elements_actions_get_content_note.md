---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0075b97a30697e09c478b3d68661c42926db92d89c57e15ee0f62c5a934aea5c
title: Get Content Note Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_elements_actions_get_content_note.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_get_content_note.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e44ce12ce727f3a83313b3a7fd142d35960739c753bba323204cebe7c999eba4
description: Get the most recent content note data for a specified record. This action is available in flows running API version 64.0 and later.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Get Content Note Action

Get the most recent content note data for a specified record. This action is available in flows running API version 64.0 and later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action panel, search for Content Note, and then select **Get Content Note**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

 
| Field | Description |
| --- | --- |
| **Content Note ID** | Required. The ID of the content note record to retrieve data from. |

## Store Output Values

 
| Field | Description |
| --- | --- |
| **Content** | A plain text string that contains the content note data for the specified record. |

## Usage

The Get Content Note action is a part of the Get Related Content Notes flow. It’s primarily used with Agentforce Sales Management. All flows are supported, including screen flows, schedule-triggered flows, and record-triggered flows.