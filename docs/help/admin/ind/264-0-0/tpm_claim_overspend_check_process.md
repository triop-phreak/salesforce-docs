---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbd5953764ecd7661a6759f303e48c2cc05f21986eb11171889cc3818221652b
title: Claim Overspent Check Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_claim_overspend_check_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_claim_overspend_check_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: beae1bf607f5115257ae593617d113504109be4c6bcee0c101a5f902df13cd2d
description: The claim overspent check prevents scenarios where the amount paid for a tactic surpasses the accrued amount. This validation helps make sure that claims don't exceed the amount earned through promotional activities.
products:
  - Consumer Goods
release: "264"
---
# Claim Overspent Check Process

The claim overspent check prevents scenarios where the amount paid for a tactic surpasses the accrued amount. This validation helps make sure that claims don't exceed the amount earned through promotional activities.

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

For the system to check overspent, make sure that these settings are done.

- **Check Claim Overspend** is enabled on the claim template.
- **Check Claim Overspend** is enabled on the tactic template.
- **Claim Overspend Threshold** is configured on the tactic template, which defines the acceptable variance.

If the overspent check is enabled for both claim template and tactic template for a tactic, the tactic is skipped during the validation.

The system calculates the these amounts for each eligible tactic.

- The total amount paid through other closed payments for that tactic.
- The amount being paid in the current transaction.
- The total accrued amount for the tactic.

When you set the claim status to **To Be Closed**, the closure process is triggered. Here are the steps for the claim closure.

- The system identifies all claim tactics on the claim that have the overspent check enabled on both their claim template and tactic template.
- For each eligible tactic, the system queries Data Cloud to retrieve the current accrued amount for the tactic.
- For each eligible tactic, the system calculates these amounts.
    - The total amount paid through other closed claims for that tactic.
    - The amount being paid in the current claim transaction.
    - The total accrued amount for the tactic. This information is retrieved from Data Cloud.
- The system checks if the total paid amount (previous + current) exceeds the accrued amount and is more than the claim overspent threshold defined on the tactic template.
- If the check passes for all tactics, the claim proceeds to close the claim. If the paid amount is more than the claim overspent threshold for any tactic, the closure fails.

When the overspent check fails, the claim status is set to Error. The closure process is halted and the claim doesn't close. A Chatter message is posted to the claim record and the claim owner is @mentioned. For each overspent tactic, the notification includes these details.

- A link to the claim-tactic record.
- The tactic name.
- A URL to the Promotion page with the relevant tactic is selected.
- The overspent amount.

Learn how to resolve claim overspend errors in this topic:

- **[Resolve Claim Overspend Error](https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_resolve_overspend_error.htm&release=264.0.0&type=5)**  
    When a claim fails the overspent check, resolve the issue and try again the closure.