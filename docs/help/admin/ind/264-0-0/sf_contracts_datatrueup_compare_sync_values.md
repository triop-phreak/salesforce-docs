---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 843ae7ddfaf552bdf0972396affa8a2f03fd49bdff9a4a916a354ce9e16b7c14
title: Compare and Sync Token Values in a Document
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_datatrueup_compare_sync_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_datatrueup_compare_sync_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 109ac480e2000e4b847527a4df8f822d3044185215972b54c167ba766c9e5398
description: View the data true-up token values from the document and the Salesforce record side by side, and decide if the values need to be updated to ensure data accuracy.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Compare and Sync Token Values in a Document

View the data true-up token values from the document and the Salesforce record side by side, and decide if the values need to be updated to ensure data accuracy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29690e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29690e74 ">To create Document Template with Data True-Up tokens:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29690e74 ">
              <p>CLM Admin</p>
              <p>OR</p>
              <p>CLM Runtime</p>
              <p>AND</p>
              <p style="margin-bottom:0;">DocGen Designer</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29690e74 ">To use Document Template with Data True-Up tokens in contract authoring:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29690e74 ">DocGen Designer</td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- Make sure that the document is generated from a template that includes Data True-Up tokens.
- Configure the Microsoft 365 Word add-in.

1. Open the document in Microsoft 365 Word add-in.
2. Select **Data True-Up** from the drop-down menu.
3. In the **Tokens** tab, review each token value and their sync status.
    1. Make sure each token shows a document value and the corresponding record value.
    2. Make sure the sync status appears as In Sync, Out of Sync, or Fetch Failed.
4. To pull the current record values from Salesforce, click **Fetch Values**.
5. To update the document value for any token, click **Edit Value**.
6. Modify the document value and save your change.
    
    You can update the repetitive tokens in the document template only collectively. You can update all instances or cancel the change.
7. To push the updated document values back to Salesforce record fields, click **Update Fields**.
8. Review the validation summary.
9. To proceed with the update, click **Update Values**.
10. To confirm the update, under Update Record Summary, click **OK**.

After you update the fields, the document is automatically checked in with a new version. You can continue editing or return to Salesforce for further actions.

#### See Also

- [Set Up Microsoft 365 and Azure Integration Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_microsoft_365_and_azure_integration_using_guided_setup.htm&type=5&language=en_US)
- [Design Document Templates in Microsoft 365 Editor](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_salesforce_contracts_connector_for_word.htm&type=5&language=en_US)
- [Contract Authoring in Microsoft 365 Editor](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_authoring.htm&type=5&language=en_US)