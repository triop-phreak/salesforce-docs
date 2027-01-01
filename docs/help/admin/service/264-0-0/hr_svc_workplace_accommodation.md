---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f04b1c231c52e1453eb56ee8b60fd5f03ae7a8782cf54b65bb295d278589301
title: Workplace Accommodation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_workplace_accommodation.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_workplace_accommodation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d166c627e443fb4bb0d5ae00c99c2f7dcbbad99732126f2bdcbde6b3899493d
description: Deploy this template to provide employees with a standardized way to request physical or operational workplace accommodations.
products:
  - Service Cloud
release: "264"
---
# Workplace Accommodation

Deploy this template to provide employees with a standardized way to request physical or operational workplace accommodations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee: Accommodation Type, Accommodation Description, Temporary Or Permanent, Preferred Contact Method.

## Fulfillment and Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Manager approval routing is expected. Use Flow Builder to define custom routing logic and fulfillment workflows.