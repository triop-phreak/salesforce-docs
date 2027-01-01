---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bfed3f53a14f625e5a9637793376320402cc3ecd8c690790efd649a78b0f741
title: Update Performance Goals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_update_perf_goals.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_update_perf_goals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27493df60a50de0a17ef8ac8f36eadd76b340fe7532abc04644f00609274a19d
description: Deploy this template to provide employees with a standardized way to update existing performance goals.
products:
  - Service Cloud
release: "264"
---
# Update Performance Goals

Deploy this template to provide employees with a standardized way to update existing performance goals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee: Goal ID, Subject, Case Origin, Title, Due Date, Started With Employee IDs, Description, Completion Date, Percent Complete.

## Fulfillment and Integration

This template includes preconfigured integration through the BambooHR connector for intake and/or fulfillment tracking. Custom logic, routing, or approvals can be managed using Flow Builder.