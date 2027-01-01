---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09c635c73a63d655f77027afbe8a4daadcf1981304bef623db20c4c534ff3e56
title: Apply for Corporate Credit Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_apply_corp_credit_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_apply_corp_credit_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1711fc9e2456449528bf7ff0f0b6bab474019087b4221ba318d854a52a262bc1
description: Deploy this template to provide employees with a standardized way to apply for a corporate credit card.
products:
  - Service Cloud
release: "264"
---
# Apply for Corporate Credit Card

Deploy this template to provide employees with a standardized way to apply for a corporate credit card.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee: Card Classification, Business Justification, Monthly Limit Request, Shipping Address, Case Origin, Subject.

## Fulfillment and Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Manager approval routing is expected. Use Flow Builder to define custom routing logic and fulfillment workflows.