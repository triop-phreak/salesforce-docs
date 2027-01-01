---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62cca7a6ca62f9ccec09cf4be0eb28b28846fe46dbd58ebdb1012a9591d71b3b
title: Create Contracts with Suppliers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_suppliers_contracts_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_suppliers_contracts_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1b6461ded33cac5d6c037bd18ce73cf7d799db8fb8fc4dc36e4f0fa5045c1e3
description: To define the arrangements with suppliers who reimburse you, create contract records. Establish contracts with suppliers to define the arrangements for suppliers to reimburse you for the expenses incurred for replacing or repairing faulty product parts. Create Sales Contract Line records to define product parts that are covered under supplier recovery contracts, and specify details such as total price, unit price, product code, and status.
products:
  - Manufacturing
release: "264"
---
# Create Contracts with Suppliers

To define the arrangements with suppliers who reimburse you, create contract records. Establish contracts with suppliers to define the arrangements for suppliers to reimburse you for the expenses incurred for replacing or repairing faulty product parts. Create Sales Contract Line records to define product parts that are covered under supplier recovery contracts, and specify details such as total price, unit price, product code, and status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76499e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76499e63 ">To create Contract records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76499e63 ">Claims Management Foundation permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76499e63 ">To create Sales Contract Line records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76499e63 ">Claims Management Foundation permission set</td>

          </tr>
        </tbody>
      </table>

The admin can add picklist values for the Stakeholder Role field on the Asset Account Participant object in Object Manager.

1. Create a contract.
    1. From the App Launcher, find and select **Contracts**.
    2. Click **New**.
    3. Select the start date of the contract.
    4. Select the account name for the contract.
    5. Enter the number of months that the contract is valid for.
    6. Select the status of the contract.
    7. Enter a description.
    8. Save your changes.
2. Create a sales contract line.
    
    1. From the App Launcher, find and select **Sales Contract Lines**.
    2. Click **New**.
    3. Enter a name for the sales contract line.
    4. Enter a line item number.
    5. Enter a description.
    6. Search for and select the contract associated with the sales contract line.
    7. Select the effective start and end dates and time of the contract.
    8. Enter a product code.
    9. Enter the quantity of products.
    10. Enter the unit price of the sales contract line.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
        
        Note This value is used for computing the claimed amount for the part in the supplier recovery claim. If there’s no value in the Unit Price field, the Claimed Amount value isn’t populated.
    11. Select the status for the sales contract line.
    12. Specify the expense recovery type. If only the part price is covered, select **Part Expense**. If part, labor, and other expenses are covered, select **Total Expense**.
    13. Select **Part Return Required** to specify if the defective part must be returned to the supplier.
    14. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note You can also add a sales contract line to the contract using the Related List tab on the Contract record.