---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4acdbe157f5a61019a02226818c65440f7a1cb2ffd6fb018c7dfeb47ef9546da
title: Comment on a Document
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_comment_document.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_comment_document.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41a66c18c9c42ac58703ad52b042bcd0b487470f7cdf4d45b8f623cce51220ef
description: Add a comment and keep it with the document approval. Spiff keeps later comments in the thread and doesn't add them to the audit trail.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Comment on a Document

Add a comment and keep it with the document approval. Spiff keeps later comments in the thread and doesn't add them to the audit trail.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40692e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40692e78 ">To comment on a document approval:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40692e78 ">
              <p>One of these privileges:</p>
              <ul>
                <li>The Company Admin default role</li>

                <li>The Finance default role</li>

                <li>A custom role with Documents: View and Document Approval Requests: Manage permissions</li>

                <li>An active team lead assignment for the user who requests the approval</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

You comment on a document with the same access that you use to approve it.

1. Open the document that is waiting for your approval.
2. On the Documents page, select the **Approval Requests** tab.
3. Select the template name for a request with the status **Ready to Approve**.
4. On the banner, click the comment icon between **Reject** and **Approve**.
5. Enter the comment.
    
    Spiff saves the comment on the approval. Spiff notifies the person who sent the approval and the assigned approvers through the existing approvals notification setting. Later comments use that same setting.

Comments on documents in Salesforce Spiff remain with the approval. Managers, and everyone assigned to approve, can view the comment. Spiff keeps later comments in the thread. Approval History and the downloaded audit trail include rejection comments only.