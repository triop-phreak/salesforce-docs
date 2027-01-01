---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b67dad863a713928631e55ea810d244b5cbbb06b3c4af7316dde0a9d3bb12029
title: Initiate Internal Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_initiate_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_initiate_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4d7d92629246e8c42ff24947090b10873a3a7cb8edfc7be46fbf0172311e627
description: Internal review enables authorized team members to analyze and verify contract information, ensuring accuracy and completeness. Contract authors can initiate an internal review from Salesforce only if the contract version is created by using the Create Contract in Microsoft 365 option.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Initiate Internal Review

Internal review enables authorized team members to analyze and verify contract information, ensuring accuracy and completeness. Contract authors can initiate an internal review from Salesforce only if the contract version is created by using the Create Contract in Microsoft 365 option.

Create the Internal Review Required contract type config and set its value to yes.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Professional**, **Enterprise**, **Unlimited**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d12819e78">USER PERMISSIONS NEEDED</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d12819e78 "> To initiate an internal review:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12819e78 ">CLM Admin</td>

          </tr>
        </tbody>
      </table>

To initiate an internal review, check out the document and create a version by using the Modify Contract in the Microsoft 365 editor option. Then, check in the document from the Microsoft 365 add-in. You can see the initiate internal review option.

When you create a contract document version, such as version 1, by using Create Contract in Microsoft 365 and check in the document from the add-in, the Check Out and Initiate Internal Review options are available. When you initiate an internal review, Salesforce generates version 2 of the document, and the Open in Microsoft 365 Editor option becomes available. Use these steps to initiate the review for version 2 of your document.

1. On the contract document page, select **Initiate Internal Review** from the Action dropdown.
    
    The internal review action is available only if the contract status is draft, and the contract document version is active.
    
    ![Initiate review action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_initiate_review.png)
2. Click **Initiate Review**.
    
    The active contract document version is automatically checked out, and a new contract document version with the status **In Review** is created.
3. Click **Open in Microsoft 365 editor**.
4. From the **Home** tab, open the **Salesforce Contracts for Word** add-in.
5. Click **Add Internal Reviewers**.
    
    You can add users with Azure credentials as reviewers directly in Microsoft 365.
6. Select how you want to add internal reviewers.
    
    - The user-based option helps you add any internal users for parallel review.
    - The profile-based option limits participation to users from a selected profile. For example, selecting the Legal profile limits participation and edits to Legal team members.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note The view access type grants read-only access to the added reviewers, while the edit access type allows the reviewers to modify the document, and edit and delete the comments.
7. To select user-based users:
    1. Select **User-Based**.
    2. In **Reviewer**, search for users by name or email address, and select the reviewers.
    3. Select an access type, such as **edit** or **view**.
    4. Click **Add**.
8. To select profile-based users:
    1. Select **Profile-Based**.
    2. From **Select Reviewer Profile**, select a profile.
    3. In **Reviewer**, search for users by name or email address, and select the reviewers.
    4. Select an access type, such as **edit** or **view**.
    5. Click **Add**.
9. To start the review process, click **Send Email**.

**See Also**

[Default Contract Type Config Settings for E-Signature](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_default_contract_type_config_settings_for_e-signature.htm&release=264.0.0&type=5 "Salesforce Contracts application provides a default set of signature settings for the contract such as defining the default reminders and expiry warnings for the envelopes submitted for e-signatures.")

[Default Contract Type Config Settings for E-Signature](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_default_contract_type_config_settings_for_e-signature.htm&release=264.0.0&type=5 "Salesforce Contracts application provides a default set of signature settings for the contract such as defining the default reminders and expiry warnings for the envelopes submitted for e-signatures.")