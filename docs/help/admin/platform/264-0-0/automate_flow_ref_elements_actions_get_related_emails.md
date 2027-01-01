---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7097dfd398eb0cb8bdb52cc3f66d8030bb3c1591e889012727336f29f6f1c59c
title: Get Related Emails Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_elements_actions_get_related_emails.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_get_related_emails.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9edb3725d7992ac42d454c10f0e504253ffc4f30dd47befcce27d39e6a1cd400
description: Get a list of emails that are related to a specific record and that were logged within a specified date range. This action is available in flows running API version 66.0 and later.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Get Related Emails Action

Get a list of emails that are related to a specific record and that were logged within a specified date range. This action is available in flows running API version 66.0 and later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action panel, search for Related Emails, and then select **Get Related Emails**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

 
| Field | Description |
| --- | --- |
| **Email Count** | Required. The number of records retrieved and stored in the emailCollection variable. |
| **End Date** | Required. The last date in the date range from which to retrieve emails. |
| **Record ID** | Required. The unique ID of the parent record from which the related emails will be retrieved. |
| **Start Date** | Required. The first date in the date range from which to retrieve emails. |

## Store Output Values

 
| Field | Description |
| --- | --- |
| **Email Collection** | A collection of email records associated with the input record ID for the specified date range. |

## Usage

The Get Related Emails action is primarily used with Agentforce for Sales. All flows are supported, including screen flows, schedule-triggered flows, and record-triggered flows.