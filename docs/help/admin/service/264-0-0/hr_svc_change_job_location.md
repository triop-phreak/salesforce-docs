---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27b966513d7dccb7b1e8c80a1aa2005abe48da245429cd458896f3eb500dfdbb
title: Change Job Location
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_change_job_location.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_change_job_location.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45365afee1370f0f6c0d7855f4823d3def496ff307145aa54f1a894930ed7fda
description: Deploy this template to standardize requests regarding office relocations, moving between corporate sites, or transitioning to remote status.
products:
  - Service Cloud
release: "264"
---
# Change Job Location

Deploy this template to standardize requests regarding office relocations, moving between corporate sites, or transitioning to remote status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee: Status, Case Origin, Current Location, Requested New Location, Effective Date, Work Arrangement, Reason for Change, Documentation.

## Fulfillment and Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Manager approval routing is expected. Use Flow Builder to define custom routing logic and fulfillment workflows.