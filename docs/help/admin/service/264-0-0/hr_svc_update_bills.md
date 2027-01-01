---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d25f93567c13035114a80f4718d14dc45c4515f3572cf7809b002e4049cf1721
title: Update Bills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_update_bills.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_update_bills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b27908572734ecaf6b4b1ff2181975756c41a6e2e6e7a0e45b1b3498fa93176
description: Deploy this template to allow HR Service Representatives to standardize modifications or updates to existing bills.
products:
  - Service Cloud
release: "264"
---
# Update Bills

Deploy this template to allow HR Service Representatives to standardize modifications or updates to existing bills.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee: Case Origin, Subject, Bill ID, Total Amount, Detail Type, Due Date, Sync Token, Reason for Change, Vendor, Account.

## Fulfillment and Integration

This template includes preconfigured integration through the QuickBooks Online connector to handle financial data sync. Custom approval paths or routing rules can be tailored in Flow Builder.