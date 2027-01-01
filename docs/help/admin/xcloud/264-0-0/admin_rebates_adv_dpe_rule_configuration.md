---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 574cd18a9d6a84842a62da37b9ce460eaa827449e70893bbee99be79a45d3184
title: Advanced Rebate and Accrual Pre-Processing - Rule Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_dpe_rule_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_dpe_rule_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a9b39a16e3fd166dcd341382a972bb2f485862c1c10dd567bf741282a790202
description: The Rule Configuration DPE reads the rebate type and benefit configuration and creates the reference records that the subsequent DPEs use. No accrual amounts are calculated at this stage.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Advanced Rebate and Accrual Pre-Processing - Rule Configuration

The Rule Configuration DPE reads the rebate type and benefit configuration and creates the reference records that the subsequent DPEs use. No accrual amounts are calculated at this stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

The DPE reads the Aggregation Criteria and Calculation Method you configured on each rebate type and converts them into Input Anchor and Rule Meta records.

   
| Rebate Type | Program | Group by Member | Group by Product |
| --- | --- | --- | --- |
| Volume-Based | AMER Program | Yes | No |
| Revenue-Based | AMER Program | Yes | No |
| Volume-Based | APAC Program | Yes | Yes |
| Revenue-Based | APAC Program | Yes | Yes |

The DPE also creates a Rule Meta record for each rebate type that specifies whether tiers are applied retroactively or in steps.

  
| Rebate Type | Program | Tier Application |
| --- | --- | --- |
| Volume-Based | AMER Program | Retroactive |
| Revenue-Based | AMER Program | Stepped |
| Volume-Based | APAC Program | Retroactive |
| Revenue-Based | APAC Program | Stepped |