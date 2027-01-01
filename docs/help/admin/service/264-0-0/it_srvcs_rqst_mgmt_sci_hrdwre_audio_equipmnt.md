---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e75e80fe1a031b8ac44d187a279dbf2403aaf20cf2bd350979c40ea649dfd89b
title: Request Audio Equipment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_hrdwre_audio_equipmnt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_audio_equipmnt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d765b5a6a12987123a9b177ef197bf9d812ca9a93f913deb860d09189ad24287
description: Deploy this template to provide employees with a standardized way to request audio equipment for meetings or events.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Audio Equipment

Deploy this template to provide employees with a standardized way to request audio equipment for meetings or events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Meeting Date: The date of the meeting or event.
- Meeting Room Details: The details of the meeting room that the employee wants to reserve.
- Meeting Duration: The duration of the scheduled meeting.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.