---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4ba98798f1f2f6c93ac96238199de697960737ed7a8526d5a67f63b6bb0fd93
title: Accrual Review Phases for Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_accrual_review_phases_promotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_review_phases_promotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb9a64d40eb8d9f8f28017d39e7d491fc86094185828c52761bd6faec45659f0
description: During review phases, accruals continue using the last approved rule values while teams update promotions. After an approver approves the changes and the promotion returns to an eligible phase, the next completed accrual cycle applies the updated rule values.
products:
  - Consumer Goods
release: "264"
---
# Accrual Review Phases for Promotions

During review phases, accruals continue using the last approved rule values while teams update promotions. After an approver approves the changes and the promotion returns to an eligible phase, the next completed accrual cycle applies the updated rule values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions where Trade Promotion Management, Data Cloud, and CRM
              Analytics are enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

On the promotion template, **Accrual Review Phases** is located in **Accrual Settings**. The phases are Planning, Modeling, Committed, and For Approval. Leaving **Accrual Review Phases** empty maintains the default accrual behavior.

A phase can't appear in both **Accrual Review Phases** and **Phases Eligible**. If a phase appears in both lists, saving the template fails with this error: A phase can't be both a review phase and eligible for accruals. Remove it from one of the lists.

While **Enable Accruals** and **Enable Promotion Closure** are selected and the promotion is in one of these phases, saving the promotion sets each Included tactic to the status Review. Planning shows the saved changes to rates, dates, and products, while accruals retain the last approved rule. Subsequent accrual cycles during review continue using that same rule.

A promotion requires one complete accrual cycle before entering a review phase for the first time. A tactic without a stored rule from that cycle has no approved rule, and entering a review phase doesn’t create one.

After the promotion returns to a phase in **Phases Eligible**, the tactic status changes to Committed. The next completed accrual cycle uses the updated rule and applies the difference as a one-time adjustment. If a change is denied, restore the changed values before the promotion returns to a phase in **Phases Eligible**. The accrual remains on the last approved rule. Use a supported save to enter a review phase and to return the approved promotion. While the promotion is in a review phase, reports show the updated planned spend alongside the approved accrual.

You can't move a promotion directly from an accrual review phase to To Be Closed or Closed. To close the promotion, complete the review workflow, restore the original values if the changes were rejected, return the promotion to a phase in **Phases Eligible** through a supported save, and then follow the standard close process.

A promotion moves from an accrual review phase to a phase outside **Phases Eligible** and **Accrual Review Phases** only when both the stored **Date From** and the current **Date From** are in the future. Users can still cancel the promotion. An invalid phase transition displays this error: You can't change promotion phase from {0} to {1} because it's not a valid transition.

When **Use accrual output for fund liability** is selected on the tactic template, the **Phase Eligible For Accruals** checkbox on the tactic fund is deselected during a review phase because that phase is not selected in **Phases Eligible**. Accruals continue using the approved rule values.