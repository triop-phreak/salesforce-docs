---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1f60ca882b7babddd7194166b367b2594648762a4ca102f79f39d32658885dc
title: Create Listing Classifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_listing_classification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_listing_classification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a30112a07c9a3a0280a0788698d43aa9ffd4d822d6c06f6487800b4113299b65
description: Create listing classifications to let users define listing modules for an account for each category in the customer data.
products:
  - Consumer Goods
release: "264"
---
# Create Listing Classifications

Create listing classifications to let users define listing modules for an account for each category in the customer data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13270e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13270e62 ">To create customer conditions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13270e62 ">
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail User </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, find and select **Customers**.
2. Select a customer.
3. In the Listing Classifications related list, click **New**.
4. Select a product category.
    
    One product category can be assigned to only one listing module.
5. Select a listing module.
    
    When mapping listing modules to a product category, you can select only modules assigned to the selected account's relevant product assortments. The system determines valid product assortments based on the first-hit algorithm. Ensure that you select unique combinations of product category and listing module for a listing classification.
6. Save your changes.