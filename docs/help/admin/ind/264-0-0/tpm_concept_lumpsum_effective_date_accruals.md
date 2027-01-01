---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14f44c37ca92c91d10d7ec724a706a3f99a3a6201d4dcfbf41f55b75c6ab0bbe
title: Lump Sum Effective Date Accrual Calculation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_lumpsum_effective_date_accruals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_lumpsum_effective_date_accruals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 474219873709510f62d92a9d7dc59ce81059390861af3e0c33dc5a7cb64df541
description: The Lump Sum Effective Date method is perfect for fixed, one-time costs, such as slotting fees or display setup charges. It applies the entire fixed amount as a single accrual on a specific date you choose.
products:
  - Consumer Goods
release: "264"
---
# Lump Sum Effective Date Accrual Calculation

The Lump Sum Effective Date method is perfect for fixed, one-time costs, such as slotting fees or display setup charges. It applies the entire fixed amount as a single accrual on a specific date you choose.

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

## Business Scenario: One-Time Display Fee

For example, you agree to a $7,000 fee for an in-store display for account X and product Y. The promotion runs from June 17 to June 24, 2025, and you want to recognize the full accrual on the first day.

A single accrual transaction of $7,000 is generated on the effective date.

Rule Definition: Create a rule and set the EffectiveDate to the day the accrual should be posted.

 
| Rule Attribute | Value |
| --- | --- |
| Rule Type | LumpSum\_EffectiveDate |
| Product | Y |
| Account | X |
| Date From | June 17, 2025 |
| Date Thru | June 24, 2025 |
| Effective Date | June 17, 2025 |
| Value | 7000 |