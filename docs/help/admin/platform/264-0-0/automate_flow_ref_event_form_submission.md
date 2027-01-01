---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d9bc159101a5a1ffd08d637e047863be2b54af687cd903e310dbd2befe8da69
title: Form Submission Automation Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_event_form_submission.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_event_form_submission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bda5243b6224bcb372aca74a2d53c60a56765d32447ee4ea090d1e8cd0a8a4a
description: Run the automation event-triggered flow when a form-submission event is received.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Form Submission Automation Event

Run the automation event-triggered flow when a form-submission event is received.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature is available in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> Edition.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

## Usage

Form submission flows that reference a Unified Individual require a 24-hour wait before performing any actions. Add a wait element and set it to at least 24 hours before any actions in the flow.

 
| Field | Description |
| --- | --- |
| **Form** | Select the form that triggers the flow when it's submitted. |

#### See Also

- [Build Automation Event-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_automation_event_triggered_flow.htm&release=264.0.0&type=5 "Configure triggers to process records when events occur in integrated applications.")