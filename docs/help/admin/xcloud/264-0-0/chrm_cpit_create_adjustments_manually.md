---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db8efe7061a1654ae7fc380b8ca37d4e6cc1df024ea5be013fc867d5e43c9391
title: Create Adjustments Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_cpit_create_adjustments_manually.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_cpit_create_adjustments_manually.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d276f4efdb5f57a9696b513aef32c5a1fd14f65bc779eb6d358822d4d48ad9b
description: Manually adjust inventory levels to ensure accuracy and currency of information and calculate the remaining quantity of unsold inventory.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create Adjustments Manually

Manually adjust inventory levels to ensure accuracy and currency of information and calculate the remaining quantity of unsold inventory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions with the Channel Revenue Management add on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37880e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37880e63 ">To manually create adjustments</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37880e63 ">Channel Partner Inventory Admin User</td>

          </tr>
        </tbody>
      </table>

When you create a manual adjustment with a Partner Inventory Item Reconciliation (PIIR) record as the transaction reference, the system doesn’t enforce validation between the transaction date and the reported date of the PIIR record. Adjustments are processed even when the dates don’t match. This behavior can result in updates being applied across reporting periods.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note The system doesn't enforce date alignment between the transaction date and the PIIR reported date. Adjustments can update quantities and close reconciliation records even when the dates differ.

To maintain accurate reconciliation:

- Ensure that the transaction date matches the reported date of the PIIR record.
- Add validations in your implementation, such as at the user interface layer, to prevent mismatched dates.

Use this process to rectify any errors or inaccuracies in inventory tracking. You can override the remaining quantity of unsold inventory that is calculated using the Upsert Partner Unsold Inventory Ledgers using Transaction Journals Data Processing Engine. See [Data Processing Engine Templates with Channel Partner Inventory Tracking](https://help.salesforce.com/s/articleView?id=xcloud.chrm_cpit_dpe_templates.htm&release=264.0.0&type=5 "Channel Partner Inventory Tracking has Data Processing Engine (DPE) templates that you can clone and customize. The templates help you to create partner unsold inventory records. Examples of processes are: converting sale and point of sale data into transaction journal records, validating price protection and ship-and-debit transactions, and calculating unsold inventory with partners.").

If there is a matching PUI, or if the quantity is more than the PUI remaining quantities, the transaction journal results in an error even after DPE process completes successfully. Resolve errors for a transaction journal by manually adjusting the transaction.

For information on creating a transaction journal, see [Create a Transaction Journal](https://help.salesforce.com/s/articleView?id=xcloud.chrm_cpit_create_transaction_journal.htm&release=264.0.0&type=5 "Use transaction journal records to capture information stored in sale documents such as orders, invoices, and shipments. This information is processed to update the Partner Unsold Inventory (PUI) records. A PUI record is created for each sale document, reflecting the original product quantity in the sale document.").

1. From the App Launcher, find and select **Partner Unsold Inventories**.
2. Select the product and account listed in the corresponding transaction journal.
3. Enter the sale price of one unit of the product mentioned in the transaction journal.
4. Enter the original quantity of inventory mentioned in the transaction journal.
5. For the Transaction Reference, select the transaction journal for which we are creating the partner unsold inventory record.
6. Save the information.
    
    A Partner Unsold Inventory record is created. This record does not display the remaining or on-hold quantities of products based on the sale records in the transaction journals.
7. To create a partner unsold inventory ledger record, navigate to the Related tab.
8. From the Partner Unsold Inventory Ledgers section, select **New**.
9. Select the Source Type as **Sale Document**.
10. Select the Transaction Type as **Credit**. Choices are:
    
    |  |  |
    | --- | --- |
    | Credit | Based on the source type, select the transaction type. For example, if the source type is Sale Document, the transaction type is of type Credit. |
    | Debit | Based on the source type, select the transaction type. For example, if the source type is Point of Sale Document, the transaction type is of type Debit. |
11. Select the parent record.
12. Select the corresponding **Partner Unsold Inventory** record.
13. Select the Status as **Approved**. The options are:
    
    |  |  |
    | --- | --- |
    | On Hold | Temporary status till the transaction is approved or rejected. |
    | Approved | If the transaction is approved. |
    | Rejected | If the transaction is rejected. |
    | Moved | In case of a change in the unit price, a new partner unsold inventory record is created and the existing units are moved to the new one. |
14. For the Transaction Reference, select the corresponding **Transaction Journal**.
    
    When the unit price changes, a price bucket is created. In that scenario, select the Partner Unsold Inventory option.
15. Select the **Transaction Date**.
    
    For reconciliations, ensure this date matches the Reported Date of the referenced PIIR record. The system does not enforce this alignment at the API level to maintain flexibility for non-reconciliation adjustments.
16. Click **Save**.
    
    If the Transaction Type is Credit, the Remaining Quantity field on the Partner Unsold Inventory record is updated to reflect the quantity of inventory that is not yet sold.