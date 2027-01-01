---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab64eec7c1f45011a8e5037188f77f1b5b32a08648f50fa7df9b2f2ae1d6188b
title: Delete Performance Goals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_delete_perf_goals.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_delete_perf_goals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25262f0ef8518abbd6d904411b046eb1b6a24f72c8a168925cacef53cd87c7d1
description: Deploy this template to provide employees with a standardized way to request the removal or deletion of performance goals.
products:
  - Service Cloud
release: "264"
---
# Delete Performance Goals

Deploy this template to provide employees with a standardized way to request the removal or deletion of performance goals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee: Goal ID, Case Origin, Subject.

## Fulfillment and Integration

This template includes preconfigured integration through the BambooHR connector for intake and/or fulfillment tracking. Custom logic, routing, or approvals can be managed using Flow Builder.