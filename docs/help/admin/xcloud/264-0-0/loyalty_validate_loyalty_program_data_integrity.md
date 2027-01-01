---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 489909462f797e8cd14cb2ae86cfa6d6c8551fda8b6410fb4f16cfcb0294e936
title: Validate Loyalty Program Data Integrity After Import
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_validate_loyalty_program_data_integrity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_validate_loyalty_program_data_integrity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e2d4f63495c3e78a02f755bd4795f65114e13e317f36071900c470176fb3712
description: After you import or migrate data to Loyalty Management, use Data Processing Engine definitions to data validation. Use the definitions to validate member point balances, and to validate loyalty ledger traceability records for active, redeemable currencies with a fixed-duration expiry model.
products:
  - Loyalty Management
release: "264"
---
# Validate Loyalty Program Data Integrity After Import

After you import or migrate data to Loyalty Management, use Data Processing Engine definitions to data validation. Use the definitions to validate member point balances, and to validate loyalty ledger traceability records for active, redeemable currencies with a fixed-duration expiry model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)

Important The Data Processing Engine definitions write error details to CRM Analytics datasets. If you don’t have access to CRM Analytics, customize the definitions to write the output to custom objects.