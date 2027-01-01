---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57688eb41aabab37668bc226faf02aed024ee89d6deda3524162286bda264cee
title: Create Transaction Journals For Point of Sale Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_cpit_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_cpit_experience_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b53e6cb8a7a26b33c5a78e13dba0bb2337ced01eb7cbc5be0070ec785063ec12
description: Partners can upload Point of Sale documents by using the Manufacturing Experience Cloud site. These documents contain data related to sales made by the partners. This data is used to create transaction journals.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create Transaction Journals For Point of Sale Data

Partners can upload Point of Sale documents by using the Manufacturing Experience Cloud site. These documents contain data related to sales made by the partners. This data is used to create transaction journals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions with the Channel Revenue Management add on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40254e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40254e61 ">To create transaction journals using point of sale data</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40254e61 ">​​Channel Partner Inventory for Experience Cloud User</td>

          </tr>
        </tbody>
      </table>

Manufacturers create an Experience Cloud site for their partners. Partners can track the status of the transaction records using the Experience Cloud Site. Manufacturers can also create records on behalf of their partners.

1. Log in to your Manufacturing Experience Cloud site.
2. To add transaction details, click **New** on the Transaction Journals page.
3. Select the Account related to the transaction.
4. For the Journal Type, select **Point of Sale Document**.
5. Select a status. Based on the selected status, the point of sale document is processed by reserving or adjusting the inventory.
    
     
    | Status | description |
    | --- | --- |
    | System Approved | Signifies onhold debit ledgers. The inventory associated with the partner unsold inventory record is held in reserve in an OnHold state for the point of sale document. |
    | Approved | Checks if there are onhold debits and approves them to create approved debit ledgers. The inventory associated with the partner unsold inventory record is held in reserve in Approved state for the point of sale document. |
    | Rejected | Checks if there are onhold debits, and rejects the ledger record if there are such records present. The inventory associated with the partner unsold inventory record is held in reserve in Rejected state for the point of sale document. |
6. Save the information.
    
    A transaction journal record of type Debit is created. The corresponding PUIL record is created with transaction type Debit. The Upsert Partner Unsold Inventory Ledgers using Transaction Journals Data Processing Engine then identifies the records with the status Pending and calculates the available inventory.

- **[Calculate On Hold Quantity](https://help.salesforce.com/s/articleView?id=xcloud.chrm_cpit_calculate_onhold_quantity.htm&release=264.0.0&type=5)**  
    Calculate the quantity of inventory that must be kept in reserve based on the transaction journal records created for a partner. The partner uploads their point of sale document for your perusal. Here, they mention the units that have been sold to the end-customer. However, instead of directly adjusting the remaining quantity of unsold inventory you have on record for that partner, you can place the mentioned quantity on hold, that is, keep it on reserve till you can assess and approve the transaction record.