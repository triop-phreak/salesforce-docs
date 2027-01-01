---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa8f70122b70920fc9157aa497208d424bb39073e20f18ad509aa620df629b02
title: Incorporate Reviewer Changes from Private External Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_incorporate_private_external_reviewer_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_incorporate_private_external_reviewer_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bd3f0c3060769a929a663e2ae1db9d754606ced4ce9146dacc4f50580cc2cce
description: After the external reviewers submit the reviewed document, the updated document with all changes is checked into Salesforce and made accessible only to the contract author. The external review changes are anonymized. The contract author receives an in-app notification and email confirming the completion of the external review and can then review the changes and finalize the updated document.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Incorporate Reviewer Changes from Private External Review

After the external reviewers submit the reviewed document, the updated document with all changes is checked into Salesforce and made accessible only to the contract author. The external review changes are anonymized. The contract author receives an in-app notification and email confirming the completion of the external review and can then review the changes and finalize the updated document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18911e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18911e71 ">To incorporate external reviewers' changes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18911e71 ">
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

1. Click the external review completed in-app notification or the email link.
    
    You can preview the contract document version with changes from the external reviewers.
2. To incorporate the changes, select the action as **Check Out**.
3. To open the document in the Microsoft 365 editor, select **Modify Contract in Microsoft 365 editor**, and click **Check Out**.
    
    You only see the Document tab when you check out and open the document in the Microsoft 365 editor. To view the document changes, including details such as which sections were updated, move the contract state to Draft, and then initiate an internal review. On the Changes tab you can view the updated sections or clauses, along with the accepted and rejected changes.
4. Click **OK**.
    
    The contract document version opens in a new tab.
5. On the Home tab, click the **Salesforce Contracts for Word** add-in.
6. Review and address ‌changes from ‌external reviewers.
7. To complete the review process, click **Check In**.
8. To confirm the request, click **Check In**.
    
    A new version of the document is created.