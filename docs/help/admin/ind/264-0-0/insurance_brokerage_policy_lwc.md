---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9153409e89e047cd19d5165fecd8d473394ad321ca614ed3e4b67d9349d6c5ea
title: Insurance Policy Lightning Web Component for Brokerage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_policy_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_policy_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8f6c10c2e0376d39c47c002030d26790e574d4fe99e1375996b9b6290798ea6
description: The Insurance Policy Lightning web component (LWC) gives insurance brokerage users quick access to important policy information directly on the Insurance Policy record.
products:
  - Insurance
release: "264"
---
# Insurance Policy Lightning Web Component for Brokerage

The Insurance Policy Lightning web component (LWC) gives insurance brokerage users quick access to important policy information directly on the Insurance Policy record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

## Overview

Insurance policies can include multiple levels of related records, such as assets, coverages, and participants. The Insurance Policy Lightning web component displays this information in a hierarchical tree so users can understand the full policy structure at a glance.

On the component, users can view:

- Policy hierarchy in a tree structure
- Effective start and end dates, total amounts, and taxes for each policy line item
- Rollup values across the hierarchy

When users select a policy line item, the side panel shows details such as commissions, premiums, taxes, fees, attributes, and other configured standard or custom fields.

## How It Works

- The hierarchy reflects the structure of the policy and its related records
- Premium values roll up from child records to parent records
- Total Term Amount represents the sum of term premium amount, term tax amount, and term fee amount.
- Total Standard Amount represents standard premium amount, standard tax amount, and standard fee amount
- Attributes related to the selected record or associated product are displayed in the side panel

- **[Add Insurance Policy Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_add_insurance_policy_lwc.htm&release=264.0.0&type=5)**  
    Use Lightning App Builder to add the Insurance Policy Lightning web component and configure its settings.