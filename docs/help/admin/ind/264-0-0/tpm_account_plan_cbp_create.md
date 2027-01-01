---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca64d9b89b38c9a3d3d210b5b6424560bed17a80133c23f0d97f4d849b09f912
title: Create a Customer Business Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_account_plan_cbp_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_account_plan_cbp_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd772f5a46ffc623aba2636b95db1c0666d6dcff205ff9dd22f24ff9425cf3d8
description: Create a Customer Business Plan (CBP) for an account and product category to set the KPIs you want to track for that combination.
products:
  - Consumer Goods
release: "264"
---
# Create a Customer Business Plan

Create a Customer Business Plan (CBP) for an account and product category to set the KPIs you want to track for that combination.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16126e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16126e66 ">To create a customer business plan:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16126e66 ">CGCloud KAM</td>

          </tr>
        </tbody>
      </table>

To change the KPIs of an account plan, create a Customer Business Plan (CBP) for the account and a product category. You can also import CBP records by using Data Loader. However, when you import a CBP, you can get the CBPs without any associated categories.

1. From the App Launcher, find and select **Customer Business Plan**.
2. Click **New**.
3. Select the customer and the category that you want to create the CBP for.
    
    To modify a CBP or perform calculations, a user requires read and write access to all the categories in the CBP. If the user has only partial access, such as read-only or read and write access to only some categories, they can’t edit the CBP, activate scenarios, or perform calculations in the CBP.
4. Select the business year.
5. Enter a description.
6. Save your changes.