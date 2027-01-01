---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 076331eb65b83a02eb042620db1f82865ef6c89fb5d1a421b1b860f6a21fe9a4
title: Review a Contract Document in Private External Review Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_review_as_an_external_reviewer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_review_as_an_external_reviewer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c2177f036fbb55ed0f2bf8b87b72e34cb612d7a71091b3da6cac2b6f30248e5
description: As an external reviewer, access the contract document from your email invitation to edit clauses, add comments, tag co-reviewers, and track changes. When all reviewers finish, one reviewer marks the review as complete to return the document to the contract author.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Review a Contract Document in Private External Review Mode

As an external reviewer, access the contract document from your email invitation to edit clauses, add comments, tag co-reviewers, and track changes. When all reviewers finish, one reviewer marks the review as complete to return the document to the contract author.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5626e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5626e69 ">To complete an external review:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5626e69 ">None</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_important.png)

Important After all other external reviewers have reviewed the document, one reviewer must mark the review as completed. Changes can't be made after the review is marked as completed.

1. Click the document link in the email.
2. Review the document and make any necessary edits.
3. To submit the reviewed document and complete the external review process, click **Complete Review** link in the email.
4. Acknowledge that the review is completed by selecting the checkbox.
5. Add comments as needed, and then click **Complete and Submit Review**.
    
    This updated document with the changes from external reviewers is checked into Salesforce. The reviewers' access is revoked and access is granted to the contract author. The contract author is notified via an in-app notification and email that the external document review is completed.

Contract author can incorporate the changes, after the review is marked as complete by an external reviewer. See [Incorporate Reviewer Changes from Private External Review](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_incorporate_private_external_reviewer_changes.htm&release=264.0.0&type=5 "After the external reviewers submit the reviewed document, the updated document with all changes is checked into Salesforce and made accessible only to the contract author. The external review changes are anonymized. The contract author receives an in-app notification and email confirming the completion of the external review and can then review the changes and finalize the updated document.")