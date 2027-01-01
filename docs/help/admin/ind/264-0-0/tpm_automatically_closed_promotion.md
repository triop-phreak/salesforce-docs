---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6496404346f2a21609ac1e1c292c938df3a52c980f8e29de6a10f1aeea177001
title: Automatically Closed Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_automatically_closed_promotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_automatically_closed_promotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8517a2f35178ddd7553995b578ba09f21d1b41854fc3d1ec7869724fe7149f2e
description: To automatically close promotions, schedule the Promotion Auto Close Batch process. This process runs for each sales organization and identifies promotions that are due for closure.
products:
  - Consumer Goods
release: "264"
---
# Automatically Closed Promotions

To automatically close promotions, schedule the Promotion Auto Close Batch process. This process runs for each sales organization and identifies promotions that are due for closure.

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

Here’s how the batch works.

1. Identifies promotions whose Auto Close Date is on or before today’s date.
2. Identifies promotions that are in the To Be Financially Closed phase. Therefore, the promotions that previously failed during closure are tried again.
3. Sets the phase to To Be Financially Closed for each promotion, and triggers a promotion calculation.
4. Processes up to 1,000 promotions per execution, one promotion at a time.
5. Logs progress and errors in the Batch Run Status records.

The Auto Close Date on the promotion is set based on when the promotion enters a phase defined in the Phases Eligible For Accruals. See [Configure Templates for Accruals](https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_configure_templates.htm&release=264.0.0&type=5 "Enable accruals in your promotion, tactic, and claim templates so that their associated promotions, tactics, and claims are eligible for accrual calculations."). The date is calculated based on the Auto-Close Offset (Months) configured in the Promotion Template. This offset defines the number of months after a promotion ends when it becomes eligible for automatic closure.