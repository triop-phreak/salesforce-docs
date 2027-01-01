---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01152cff7fefc6d97917143afb8af78cd3c1062f627fbdca29a2c6acdfd19ef5
title: Initiate Private External Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_initiate_private_external_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_initiate_private_external_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d420d264a52784a1ab1447974ab736b209ddd03a40f0c709a33f221c5bf6b4a6
description: Initiate a private external review and send a sanitized document copy to external reviewers. Internal comments and user details are removed to protect sensitive information. When the review is complete, changes are anonymized and access returns to the author.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Initiate Private External Review

Initiate a private external review and send a sanitized document copy to external reviewers. Internal comments and user details are removed to protect sensitive information. When the review is complete, changes are anonymized and access returns to the author.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67097e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67097e71 ">To initiate an external online review:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67097e71 ">
              <p>CLM Admin</p>
              <p>OR</p>
              <p>CLM User</p>
              <p>OR</p>
              <p style="margin-bottom:0;">CLM Digital Experience Partner
                User</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- Make sure the contract is in Negotiating state for the Initiate External Review action to be available.
- Make sure the document template doesn't contain shapes, because external private review won't work if shapes are present in the template.
- Make sure the CLM admin has completed the configurations to enable private online external review. See [Configure Private Online External Review](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_private_external_review_one.htm&release=264.0.0&type=5 "CLM admin must complete a few configurations so that contract authors can initiate private online external reviews. It includes creating a Digital Experience site, setting up a contract-type config setting for external review, and enabling the external review feature from the Microsoft 365 and Azure Integration guided setup.").

To initiate a private external review.

1. Open the contract document version that you want to send for external review.
2. Select **Initiate External Review** from the Action drop down.
3. Select **Initiate an Online Review**, and then click **Next**.
4. Select **Private Review**, and then click **Check Out Document**.
5. To make the **Add External Reviewers** button active, refresh the page.
6. Click **Add External Reviewers**.
7. Type the email address of the user that you want to add as an external reviewer.
8. Select the access type for reviewer, such as edit and view. Click **Add**.
    
    The view access type grants read-only access to the reviewers, while the edit access type enables the reviewers to modify the document, and to edit and delete their comments.
9. Click **Send** to start the review process.
    
    The external reviewers are added to the document, and an email containing a link to access the document for third-party review is sent to the intended recipients.

[Review a Contract Document in Private External Review Mode](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_review_as_an_external_reviewer.htm&release=264.0.0&type=5 "As an external reviewer, access the contract document from your email invitation to edit clauses, add comments, tag co-reviewers, and track changes. When all reviewers finish, one reviewer marks the review as complete to return the document to the contract author.")

- **[Review a Contract Document in Private External Review Mode](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_review_as_an_external_reviewer.htm&release=264.0.0&type=5)**  
    As an external reviewer, access the contract document from your email invitation to edit clauses, add comments, tag co-reviewers, and track changes. When all reviewers finish, one reviewer marks the review as complete to return the document to the contract author.
- **[Incorporate Reviewer Changes from Private External Review](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_incorporate_private_external_reviewer_changes.htm&release=264.0.0&type=5)**  
    After the external reviewers submit the reviewed document, the updated document with all changes is checked into Salesforce and made accessible only to the contract author. The external review changes are anonymized. The contract author receives an in-app notification and email confirming the completion of the external review and can then review the changes and finalize the updated document.
- **[Restart Private External Review](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_restart_private_external_review.htm&release=264.0.0&type=5)**  
    Restart an external private review to begin the process again with a revised set of reviewers. A fresh document copy is created, previous reviewers and their changes are excluded, and the author must re-add all required reviewers.