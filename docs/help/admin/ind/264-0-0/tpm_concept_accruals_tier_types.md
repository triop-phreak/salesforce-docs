---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3de7ed3dd79e04d7d8150963345824616437c7e602e8e963d28d936754d950f1
title: Tier Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_accruals_tier_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_accruals_tier_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e1df46b37a79e1e7ed2a37253b997dea6a0395099f66b252fffea0dc92266a1
description: The tier type and values defined for each tier decides how the engine calculates accruals. The output for the same volume can differ based on the tier type you select for the calculation.
products:
  - Consumer Goods
release: "264"
---
# Tier Types

The tier type and values defined for each tier decides how the engine calculates accruals. The output for the same volume can differ based on the tier type you select for the calculation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade Promotion
              Management, Data Cloud, and CRM Analytics are enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Tiered - Retroactive](https://help.salesforce.com/s/articleView?id=ind.tpm_tier_retroactive.htm&release=264.0.0&type=5)**  
    The engine calculates the accrual value for the entire volume referencing the value of the highest tier achieved. Only one output is generated per day.
- **[Tiered - Stepped](https://help.salesforce.com/s/articleView?id=ind.tpm_tier_stepped.htm&release=264.0.0&type=5)**  
    In a stepped tier, the accrual rate increases as cumulative volume crosses tier thresholds, producing multiple output records per day when a boundary is crossed.
- **[Growth - Stepped](https://help.salesforce.com/s/articleView?id=ind.tpm_growth_stepped.htm&release=264.0.0&type=5)**  
    The accruals are calculated based on units sold over the baseline and a stepped-tier logic is applied.
- **[Growth - Retroactive](https://help.salesforce.com/s/articleView?id=ind.tpm_growth_retroactive.htm&release=264.0.0&type=5)**  
    The engine calculated accruals based on units sold over the baseline and applies a retroactive-tier logic.