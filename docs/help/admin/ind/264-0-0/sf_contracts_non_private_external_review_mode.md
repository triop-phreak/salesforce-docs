---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 038baaece78d814595aa065763ddc55410d1876890421f7095375943221de37a
title: Review a Contract Document in Non-Private External Review Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_non_private_external_review_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_non_private_external_review_mode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1954a16f9e8121b56374d11abacf94a06e674aa3e825fca92be5aacdb19de990
description: After the contract author sends the contract for external review, reviewers open the document, make tracked changes and comments, and mark their review as complete. The review status updates in Salesforce, where the contract author checks review status and check the document back in when all reviewers complete their review.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Review a Contract Document in Non-Private External Review Mode

After the contract author sends the contract for external review, reviewers open the document, make tracked changes and comments, and mark their review as complete. The review status updates in Salesforce, where the contract author checks review status and check the document back in when all reviewers complete their review.

### Required Editions

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42289e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42289e80 ">To complete an external non-private review:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42289e80 ">None</td>

          </tr>
        </tbody>
      </table>

In a non-private external review, all reviewers edit the same Microsoft Word document. As reviewers add comments and track changes, the updates are visible to everyone participating in the review.

Before you Begin

- Install the [Salesforce Contracts for Word add-in](https://marketplace.microsoft.com/en-us/product/WA200005096?tab=Overview).
- Make sure that you can log in to the add-in with your review credentials.

1. Access and review the contract as an external reviewer.
    1. Open the invitation email from the contract author.
        
        The link in this email only works for the direct recipient.
    2. Click **Open** in the email.
        
        The contract document opens in Microsoft 365 Word Online in your browser.
    3. On the **Home** tab, click the **Salesforce Contracts for Word** add-in.
    4. If prompted, log in to your Microsoft account and select your organization.
        
        The Salesforce Contracts Connector for Word sidebar loads.
    5. Review the available tabs: **Changes**, **Comments**, and **Document**.
        
        Track changes are automatically enabled. All edits you make are tracked as suggestions.
    6. Review the contract and make your edits directly in the document.
        
        Tracked changes appear as colored insertions and strikethrough text.
    7. To add a comment, select the relevant text in the document and use the **Comments** tab in the sidebar to start a conversation.
        
        Comments are visible to all reviewers and the contract author.
2. Complete the external review.
    1. In the Salesforce Contracts Connector for Word sidebar, click **Mark as Complete**, after you finish your edits and comments.
    2. In the **Mark as Complete** dialog, select **I consent to capture my data**, and then click **Next**. Or, to skip the consent step, click **Next** directly.
        
        Salesforce saves your name and review information to support reporting.
    3. Click **Complete Review**.
        
        The **View Review Status** link becomes active. The **Changes** tab shows a summary of all edits by section, labeled Edited or Deleted. The contract author can check review status and check the document back in when all reviewers complete their review.
3. As a contract author, review and incorporate external reviewer changes and checks in the document.
    1. Open the contract document in Salesforce Contracts and click **Open in Microsoft 365 editor**.
    2. In the Salesforce Contracts Connector for Word sidebar, review the **Changes** tab.
        
        The tab shows **Review Completed** with a summary of reviewer changes by section.
    3. To verify the reviewer’s status, click the **View Review Status**.
        
        The **External Review Status** dialog shows the reviewer’s name, access type, and status as Completed.
    4. Review tracked changes in the document.
        
        An Accept or reject suggestion tooltip appears on each change.
    5. In the **Comments** tab, read reviewer comments and reply if needed.
    6. Click **Check In**, and then confirm by clicking **Check In** again.
    7. Click **OK**.
        
        After check-in is complete, Salesforce Contracts creates a document version and marks it as Active with all tracked changes preserved.