---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bf10468363358461860ce361c8badaea6b326bdedc21c4ffc35a054b32b41f8
title: Initiate Non-Private External Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_initiate_online_external_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_initiate_online_external_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ef3925478c8a1dcd3ad4e3891f13967689f6a5f37399c5eeca0f8d1afc85e55
description: Contract authors can initiate an online non-private external review process from the Microsoft 365 add-in. In non-private reviews, the contract author can view all changes and comments made by external reviewers during the review process and can accept or reject them.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Initiate Non-Private External Review

Contract authors can initiate an online non-private external review process from the Microsoft 365 add-in. In non-private reviews, the contract author can view all changes and comments made by external reviewers during the review process and can accept or reject them.

### Required Editions

Prerequisite: Make sure that the contract is in the negotiating state for the Initiate External Review action to be available.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4588e85">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4588e85 ">To initiate an external non-private review:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4588e85 ">Microsoft 365 Word User</td>

          </tr>
        </tbody>
      </table>

1. Open the contract document version that you want to send for external review.
2. Select the action as **Initiate External Review**.
    
    ![The action dropdown shows the Initiate External Review option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_initiate_external_review_dropdown.jpg)
3. Select **Initiate an Online Review**, and then click **Next**.
4. Select **Non-Private Review**, and then click **Check Out Document**.
    
    The contract document version is automatically checked out and the Open in Microsoft 365 button becomes active.
5. Click **Open in Microsoft 365**.
    
    The contract document version opens on a new tab in the Microsoft 365 editor.
6. Click the **Salesforce Contracts for Word** add-in on the Home tab.
7. Click **Add External Reviewers**.
8. Search for and select reviewers by their name or email address.
    
    You can also add the email address of the user that you want to add as an external reviewer.
9. Select the access type for reviewers, such as edit and view, and then click **Add**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note The view access type grants read-only access to the reviewers, while the edit access type enables the reviewers to modify the document, and to edit and delete the comments.
10. Click **Send Email** to start the review process.
    
    An email with the link to the contract document is sent to the reviewers.

- **[Review a Contract Document in Non-Private External Review Mode](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_non_private_external_review_mode.htm&release=264.0.0&type=5)**  
    After the contract author sends the contract for external review, reviewers open the document, make tracked changes and comments, and mark their review as complete. The review status updates in Salesforce, where the contract author checks review status and check the document back in when all reviewers complete their review.