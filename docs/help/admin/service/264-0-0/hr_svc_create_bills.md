---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fedd79a5dd66313a7f32a1d4df5f9222bda95e522937a9f0e417cf19b94b0908
title: Create Bills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_create_bills.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_create_bills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5ab54c951e1f9184cf01ffdffb2a418f39686fe55a3c9c804b724c3d3ca74a6
description: Deploy this template to allow HR Service Representatives to standardize the process of creating new financial bills.
products:
  - Service Cloud
release: "264"
---
# Create Bills

Deploy this template to allow HR Service Representatives to standardize the process of creating new financial bills.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee: Goal ID, Case Origin, Subject.

## Fulfillment and Integration

This template includes preconfigured integration through the QuickBooks Online connector to handle financial data sync. Custom approval paths or routing rules can be tailored in Flow Builder.