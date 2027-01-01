---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7addad2bbf57479d0cbf1ac5f5895ae5f6a7b5ee742420d3ea3a71754277de76
title: Create Performance Goals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_create_perf_goals.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_create_perf_goals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90eca5b928b035ae28d7e8b292742332394c9b57dd87af0bf2b72b434e5cca8d
description: Deploy this template to provide employees with a standardized way to create new performance goals.
products:
  - Service Cloud
release: "264"
---
# Create Performance Goals

Deploy this template to provide employees with a standardized way to create new performance goals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee: Title, Description, Due Date, Percent Complete, Shared with Employee IDs, Start Date, Case Origin, Subject.

## Fulfillment and Integration

This template includes preconfigured integration through the BambooHR connector for intake and/or fulfillment tracking. Custom logic, routing, or approvals can be managed using Flow Builder.