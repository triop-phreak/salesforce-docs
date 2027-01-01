---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9561c4551fca780dae62461a10b2eb1c7db2b782a3b58a8c09340fbe28797085
title: Add Related Customer's Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_add_related_customer_relationship.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_related_customer_relationship.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c89bd8b130cfe6c041bdc358dc4ee812b1b3bae6422077f0ad599b90cd9128d
description: Add information about relationships for your related customer. For example, if you've a payer, add information about the other accounts that your payer is related to.
products:
  - Consumer Goods
release: "264"
---
# Add Related Customer's Relationships

Add information about relationships for your related customer. For example, if you've a payer, add information about the other accounts that your payer is related to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18585e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18585e63 ">To create customer conditions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18585e63 ">
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, find and select **Customers**.
2. Select a customer.
3. In the Customer Relationships related list, click **New**.
4. Select a related customer.
5. Select a relationship type:
    
    - Bill To
    - Delivery Recipient
    - Payee
    - Payer
    - Wholesaler
6. Select the relationship as the primary relationship.
7. Enter the validity period for the relationship, and then save your changes.