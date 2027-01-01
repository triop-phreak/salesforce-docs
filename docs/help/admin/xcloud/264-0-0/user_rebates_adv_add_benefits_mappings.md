---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25624b8053c56b632d66e2fb3ea196a2941062bdad2014cd7d086ecf05f117fb
title: Add Benefits and Benefit Mappings for a Rebate Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_add_benefits_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_add_benefits_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88615d5d5a2c1156304a6307bf58a81ac6cfb67a7d318416e5dee38bdb9480ac
description: Create benefits for an advanced rebate type to define thresholds and how payouts are scaled. You can introduce granularity by adding benefit-mapping criteria, which the engine uses as Anchors during high-volume processing in Data Cloud.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Add Benefits and Benefit Mappings for a Rebate Type

Create benefits for an advanced rebate type to define thresholds and how payouts are scaled. You can introduce granularity by adding benefit-mapping criteria, which the engine uses as Anchors during high-volume processing in Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

- Define Tiers: Add benefit tiers with a range of sales targets (Min/Max) and the applicable benefit value.
- Configure Mappings: Use the Benefit Mapping related list to differentiate benefits by account territory, product category, or custom fields.
- Advanced Logic: Ensure the mapped fields exist on both the Program Rebate Type Benefit and the Transaction Journal so the engine can match records correctly in DPE on Data Cloud. Benefit mappings and anchor criteria must be the same. Benefits with different products or anchor values can only be created if the corresponding benefit mappings are configured. The engine uses only exact matching between the benefit's mapped field value and the transaction data. If no exact match is found, benefit will not be applied to the transaction.

- **[Create Benefits](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_create_benefits.htm&release=264.0.0&type=5)**  
    Add benefits to a rebate type to define qualifying ranges and benefit values for each range. View and edit benefits from the Benefits tab on a Rebate Type record.
- **[Add Benefit Mappings](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_add_benefit_mappings.htm&release=264.0.0&type=5)**  
    Create qualifying criteria for your benefits to differentiate them by product category, region, and other business-specific dimensions. To introduce the criteria into the benefit structure, map similar fields in the Program Rebate Type Benefit and the Transaction Journal objects.