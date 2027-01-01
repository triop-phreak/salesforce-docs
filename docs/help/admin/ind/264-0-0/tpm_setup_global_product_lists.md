---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2de4a37b78f0f1628a020d3df9c12c1aca753436bb9cbdd68edbded008bcf70e
title: Set Up Global Product Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_setup_global_product_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_setup_global_product_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a81363c23c3f2c7251ce280563836f9ef51b7a3801e9fcbfdc7d52d86d2434d
description: Configure a sales organization to ensure that when the AccountProductListWorker batch process runs, the system creates a global product list for the account in the sales organization.
products:
  - Consumer Goods
release: "264"
---
# Set Up Global Product Lists

Configure a sales organization to ensure that when the AccountProductListWorker batch process runs, the system creates a global product list for the account in the sales organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33218e66">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33218e66 ">To set up global product lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33218e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Sales Organization**.
2. Select the sales organization that you want a global product list for.
3. In Account Product List Type, select **Global**.
4. In the Product List Measures section, select the processing service tables that are checked to add products to the global list.
    
    For example, select BASP (base price) in the Account Product Measure field. When the batch process runs, the Account Product table is checked. Only if a base price is available for a product for an account, the product is added to the account’s global product list.
5. Sync your changes with the processing service.