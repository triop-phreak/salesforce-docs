---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d18ea8f74fefa7237562eaca1dba46d461fb1552c605d9d865965da0eaca5ae5
title: Reject a Document Approval
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_reject_documents.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_reject_documents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4e2fc5a8ab9cf1ce4bbbd6e41e93db7f9ff17aca81ef66f5066596fc200037c
description: Stop an approval route and keep the workflow and comments. Rejecting a document requires a comment before you void the document and send a new one.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Reject a Document Approval

Stop an approval route and keep the workflow and comments. Rejecting a document requires a comment before you void the document and send a new one.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80106e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80106e78 ">To reject a document approval:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80106e78 ">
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

Rejection stops an in-progress approval route for a sent document in Salesforce Spiff. The route ends at the rejected step, and the remaining steps in that workflow stay incomplete. Spiff keeps the rejected workflow as history.

You reject a document with the same access that you use to approve it.

1. On the Documents page, select the **Approval Requests** tab.
2. Select the template name for a request with the status **Ready to Approve**.
3. On the banner, click **Reject**.
    
    The Reject Document window opens.
4. In **Description**, enter the reason for the rejection.
    
    A rejection requires a comment. Spiff stores the comment on the approval, and everyone assigned to the approval can view it. The rejected workflow and its comments stay on that document.
5. To add a supporting file, select the file or drag it to **Supporting documents**.
    
    Spiff accepts PDF, DOC, and PNG files up to 10 MB. Supporting files are optional.
6. Click **Reject**.
    
    Approval History shows who rejected the document, when they rejected it, the IP address, and the comment. The same details appear in the audit trail when the document is downloaded. Spiff notifies the person who sent the approval and the assigned approvers through the existing approvals notification setting. Later comments stay in the comment thread.
7. On the Approval Requests tab, select **Rejected** to find rejected documents.

Rejection doesn't void a sent document. Void the document separately, and then send a new document. Comments stay on the rejected document approval and aren't included on the new document.