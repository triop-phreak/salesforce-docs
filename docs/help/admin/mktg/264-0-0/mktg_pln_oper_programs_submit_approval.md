---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 922455eeb92f8dff11210d86a9ba9a952fc58c4fa2ea69118ba8550053200201
title: Submit or Recall a Marketing Program for Approval in Marketing Planning and Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_pln_oper_programs_submit_approval.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_programs_submit_approval.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99b94f9478254798a20a4d55461a2818ac4224a75d32746ef97c739228d7d473
description: Marketing managers submit a program for approval to route it to the right reviewers for sign-off before it goes live. They can recall a submission while it's still pending. While approval is pending, the program stays locked.
products:
  - Marketing
release: "264"
---
# Submit or Recall a Marketing Program for Approval in Marketing Planning and Operations

Marketing managers submit a program for approval to route it to the right reviewers for sign-off before it goes live. They can recall a submission while it's still pending. While approval is pending, the program stays locked.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm&amp;release=264.0.0&amp;type=5" title="Marketing Planning and Operations requires specific Salesforce editions and licenses. Learn about the editions, licenses, and add-ons that provide access, including the add-on for planning agents.">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d81178e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81178e67 ">To submit a program for approval:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81178e67 ">
              <p><span>Marketing Planning and Operations</span> Leader permission set group</p>
              <p>OR</p>
              <p style="margin-bottom:0;"><span>Marketing Planning and Operations</span> Specialist permission set group</p>
            </td>

          </tr>
        </tbody>
      </table>

Your Salesforce admin sets up Advanced Approvals before you can submit a program for approval.

By default, approvals route to the submitter's manager, so set each user's manager in Salesforce. Your Salesforce admin can change the approval workflow and its steps to match your company's requirements, so the approval path can differ.

1. On the marketing program, click **Submit for Approval or Recall** from the highlights panel.
2. Enter any submission comments and submit.
    
    The program routes for approval and stays locked while approval is pending.
    
    If you don't have a manager assigned, you get a notification. Ask your Salesforce admin to set your manager.
3. To pull back a request that's still pending, open the program and click **Submit for Approval or Recall** again.

Approvers find their requests on the My Approvals card on the home page of the Marketing Planning & Operations app. Opening a request shows the approval work item, where the approver approves or rejects it. The program's Approvals tab shows a read-only approval history.

#### See Also

- [_Salesforce Help:_ Track Your Approvals](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_manage_approvals.htm&release=264.0.0&type=5 "When you submit a program, campaign, or tactic for approval, it goes to an approver to review before it goes live. You can follow where each request stands from submission to decision, and act on the requests that others send you to approve.")