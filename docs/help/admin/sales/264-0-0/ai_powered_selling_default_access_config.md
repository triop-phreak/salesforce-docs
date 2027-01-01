---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d98de080e786d599f1a32ef1f1af24890a572b7750fb0b827d5e7853c1ff8081
title: Understand Default Access Setup for AI-Powered Selling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/ai_powered_selling_default_access_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.ai_powered_selling_default_access_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c142a097a87e1cb79346ab525981eb52f62132454a9b8d271e52badd65fc226b
description: When you grant access from the AI Powered Selling Initial Setup page, Salesforce identifies existing access components and creates only the missing ones in your org. This process helps you start quickly without setting up roles or activity sync beforehand.
products:
  - Sales Cloud
release: "264"
---
# Understand Default Access Setup for AI-Powered Selling

When you grant access from the AI Powered Selling Initial Setup page, Salesforce identifies existing access components and creates only the missing ones in your org. This process helps you start quickly without setting up roles or activity sync beforehand.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> editions with the Sales Foundation add-on.</td></tr></tbody></table>

Here’s how Salesforce behaves in different org scenarios.

| Org Scenario | What Salesforce Creates | What You Can Assign |
| --- | --- | --- |
| No role and no EAC configuration | The Seller role and the Default Sync for Seller Einstein Activity Capture (EAC) configuration | The Standard Seller permission set group, the Seller role, and the Default Sync for Seller EAC configuration. |
| Has roles but no EAC configuration | The Default Sync for Seller EAC configuration | The Standard Seller permission set group and the Default Sync for Seller EAC configuration configuration. You choose which existing role to assign. |
| Has an EAC configuration but no role | The Seller role | The Standard Seller permission set group and the Seller role. You choose which existing EAC configuration to assign. |
| Has at least one role and one EAC configuration | Nothing | You choose which role and which EAC configuration to assign. The Standard Seller permission set group is always assigned. |