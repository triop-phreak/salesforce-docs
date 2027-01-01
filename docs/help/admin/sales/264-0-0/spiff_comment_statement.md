---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6712092e1c9573774ae4e01b24fdcc3c68ec8a19a762d949de4a775d71efdb9
title: Comment on a Statement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_comment_statement.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_comment_statement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af6da17d5e243b13e036e32be5df2d893f14f80aec790a5b51234f38a3965f7e
description: Add a comment and keep it with the statement approval. The comment stays in the thread after a new workflow starts.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Comment on a Statement

Add a comment and keep it with the statement approval. The comment stays in the thread after a new workflow starts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20186e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20186e78 ">To comment on a statement approval:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20186e78 ">
              <p>One of these privileges:</p>
              <ul>
                <li>The Company Admin default role</li>

                <li>The Finance default role</li>

                <li>An active team lead assignment for the statement owner's current team</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

A comment on a statement approval in Salesforce Spiff stays on the approval. The comment remains in the thread after a new workflow starts. Managers, and everyone assigned to approve, can view the comment.

You comment on a statement with the same access that you use to approve it.

1. Open the statement that is waiting for your approval.
2. From Admin, select **Approvals**.
3. Select the statement period, and then select the rep to open the statement.
4. On the statement, click **Comment**.
5. On the Approvals page, click **Details**, then click **Take Action** and select **Comment**.
    
    The Comment on Statement Approval window opens.
6. In **Description**, enter the comment.
    
    Spiff saves the comment on the approval. The comment stays in the comment thread after a new workflow starts.
7. On the Approvals page, click the number in the Comments column.
8. In the comment thread, enter the comment, and then click **Post Comment**.
    
    To mention a person, enter the at (@) sign and the person's name. Spiff notifies the person who sent the approval and the assigned approvers through the existing approvals notification setting. Later comments use that same setting.

The comment appears in the comment thread. Spiff keeps the comment with the statement approval after a new workflow starts.