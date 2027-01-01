---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cb10cf5d001eeb31b014d596652248bcaa83daa51de81b82b42925f6eb79186
title: Submit or Recall a Marketing Tactic for Approval in Marketing Planning and Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_pln_oper_tactics_submit_approval.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_tactics_submit_approval.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f36c2d36d3892d3d75271d8cb5f6e7d9c513f1b4a06db34b14545e66e6238c27
description: Campaign and marketing managers submit a tactic for approval to route it to a reviewer for sign-off before it goes live. They can recall a submission while it's still pending.
products:
  - Marketing
release: "264"
---
# Submit or Recall a Marketing Tactic for Approval in Marketing Planning and Operations

Campaign and marketing managers submit a tactic for approval to route it to a reviewer for sign-off before it goes live. They can recall a submission while it's still pending.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm&amp;release=264.0.0&amp;type=5" title="Marketing Planning and Operations requires specific Salesforce editions and licenses. Learn about the editions, licenses, and add-ons that provide access, including the add-on for planning agents.">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d28396e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28396e67 ">To submit a tactic for approval:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28396e67 ">
              <p><span>Marketing Planning and Operations</span> Leader permission set group</p>
              <p>OR</p>
              <p style="margin-bottom:0;"><span>Marketing Planning and Operations</span> Specialist permission set group</p>
            </td>

          </tr>
        </tbody>
      </table>

Your Salesforce admin sets up Advanced Approvals before you can submit a tactic for approval. Approval is a separate check from compliance review. It routes the tactic to a reviewer for sign-off.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note Routing to your manager is the default. Your Salesforce admin can change the approval workflow and its steps to match your company's requirements, so your approval path differs.

1. On a marketing tactic, click **Submit for Approval or Recall** from the highlights panel.
2. Enter any submission comments and submit.
    
    The tactic routes for approval and stays locked while approval is pending.
    
    If you don't have a manager assigned, you get a notification. Ask your Salesforce admin to set your manager.
3. To pull back a request that's still pending, open the tactic and click **Submit for Approval or Recall** again.

The tactic's Approvals tab shows a read-only approval history. Approvers act on the request from the My Approvals card. To learn how approvers respond, see [Track Your Approvals](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_manage_approvals.htm&release=264.0.0&type=5 "When you submit a program, campaign, or tactic for approval, it goes to an approver to review before it goes live. You can follow where each request stands from submission to decision, and act on the requests that others send you to approve.").

#### See Also

- [_Salesforce Help:_ How Marketing Tactics Are Reviewed and Approved](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_tactics_review_approval.htm&release=264.0.0&type=5 "Before a marketing tactic goes live, it clears two separate checks: a compliance review and an approval. The compliance review checks the work against brand, regulatory, and policy standards, and the approval routes the work to a person for sign-off. These two checks are independent, so one doesn't stand in for the other. A tactic can pass one while the other is still open.")
- [_Salesforce Help:_ Track Your Approvals](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_manage_approvals.htm&release=264.0.0&type=5 "When you submit a program, campaign, or tactic for approval, it goes to an approver to review before it goes live. You can follow where each request stands from submission to decision, and act on the requests that others send you to approve.")