---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90ff5738f3c6de8537928a413b11c674687c66f4d2a40e4918f19c7f2e11ca4a
title: Create Contracts from Quotes and Orders for Partner Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_setup_create_contracts_from_quotes_and_orders_for_partner_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_setup_create_contracts_from_quotes_and_orders_for_partner_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d81e2dde925ec8fefa67979421cdca6eff37b7d64c149dbcd5376eafe165e66d
description: Configure the required access, permissions, and page layout settings so partner users can create contracts from quotes and orders.
products:
  - Revenue Cloud
release: "264"
---
# Create Contracts from Quotes and Orders for Partner Users

Configure the required access, permissions, and page layout settings so partner users can create contracts from quotes and orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Quotes are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d149297e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149297e69 ">To set up partner users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149297e69 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Revenue Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Set up sharing settings.
    1. From Setup, in the Quick Find box, enter Sharing Settings and select it.
    2. For these objects, set Default External Access to Public Read Only.
        
        - Account
        - Contract
        - Quote
        - Order
2. Assign these permission set licenses to the partner user's permission set.
    
    - Salesforce Pricing Runtime User
    - Rule Engine Runtime
    - Price and Tax Calculations on Quotes for Customer Community Plus License
    - Product Catalog Management Viewer
    - Create Orders from Quotes for Customer Community Plus License
    - Run Flows
3. In the partner user's permission set, turn on these object permissions.
    
     
    | Object | Permissions |
    | --- | --- |
    | Order | Read, Edit |
    | Quote | Read, Edit |
    | Account | Read |
    | AppUsageAssignment | Create, Read |
    | Pricebook2 | Read |
    | Product2 | Read |
    | Opportunity | Read |
    | Contract | Create, Read, Edit |
    | ContractItemPrice | Create, Read, Edit |
    | ContractItemPriceAdjTier | Create, Read, Edit |
    | Contact | Read |
4. In the partner user's permission set, turn on these field permissions.
    
     
    | Field | Permissions |
    | --- | --- |
    | Quote.Account | Read |
    | Quote.QuoteAccount | Read |
    | Quote.Contract | Read, Edit |
    | QuoteLineItem.StartDate | Read |
    | Order.Contract | Read, Edit |
    | Contract.StartDate | Read, Edit |
    | Contract.IsPricingContract | Read |
    | Contract.Pricebook2 | Read, Edit |
    | ContractItemPrice.ProductSellingModel | Read, Edit |
    | ContractItemPrice.SellingModelType | Read |
    | ContractItemPrice.Price | Read, Edit |
    | ContractItemPrice.DiscountType | Read, Edit |
    | ContractItemPrice.DiscountValue | Read, Edit |
    | ContractItemPrice.EndDate | Read, Edit |
5. In the partner user's permission set, under System Permissions, turn on these permissions.
    - View Setup and Configuration
    - API Enabled
6. Add the New Contract action to the Quote Partner Layout.
    1. From Setup, in the Quick Find box, enter Object Manager and select it.
    2. Select **Quote**, and then select **Page Layouts**.
    3. Open Quote Partner Layout.
    4. Add the New Contract action to the layout.
    5. Save your changes.