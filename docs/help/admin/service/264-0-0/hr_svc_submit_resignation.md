---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe45b6f0647d477144f08a0c0a3e3d8707bfd965bf061ab757591c87c3ef3fe2
title: Submit Resignation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_submit_resignation.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_submit_resignation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49c0e6551f09cd921fd0473627b3592333f273dc3250d3660fee5dc6ad90baaa
description: Deploy this template to give employees a structured, confidential framework to submit a formal resignation or exit request.
products:
  - Service Cloud
release: "264"
---
# Submit Resignation

Deploy this template to give employees a structured, confidential framework to submit a formal resignation or exit request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Default: Case Origin, Status.
- Resignation Details: Proposed Last Working Date, Primary Reason, Comment.

## Fulfillment and Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Manager approval routing is expected. Use Flow Builder to define custom routing logic and fulfillment workflows.