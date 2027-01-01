---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a313c4b849b7ad8fa69738484c6dd6f15997e1d7a8e3e3f5bf15eae7d71f9fa1
title: Restart Private External Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_restart_private_external_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_restart_private_external_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e31d44e79b2eed4a51d6dbdcfe236ed6cbeffac1c53d71e56d305e06d6da20b
description: Restart an external private review to begin the process again with a revised set of reviewers. A fresh document copy is created, previous reviewers and their changes are excluded, and the author must re-add all required reviewers.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Restart Private External Review

Restart an external private review to begin the process again with a revised set of reviewers. A fresh document copy is created, previous reviewers and their changes are excluded, and the author must re-add all required reviewers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20169e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20169e71 ">To restart a private external review:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20169e71 ">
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

Before you restart private external review, make sure that the status of the contract is In External Review.

When you share a document for review, you can give the reviewers view or edit access. Third-party reviewers can't see the internal comments or changes made by contract authors and internal reviewers. By default, the track changes are on.

1. Open the contract document version that you've already sent for private external review.
2. Click **New Review**, and then click **Add Reviewers**.
3. Type the email address of the user that you want to add as an external reviewer.
4. Select the access type for reviewer, such as edit and view. Click **Add**.
    
    The view access type grants read-only access to the reviewers, while the edit access type enables the reviewers to modify the document and to edit and delete their comments.
5. To start a fresh review process, click **Send**.
    
    The external reviewers are added to the document, and an email containing a link to access the document for third-party review is sent to the intended recipients.