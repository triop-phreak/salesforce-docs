---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22e9bb99deddf8a402844be3b3cb56a0f9866b53b3ed35b1337d8860282797cd
title: Create Product Assortments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_create_prod_assort.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_prod_assort.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e478dee70e61d5b9e193de26ce9f17ecad33fafdbb8e583687776e391760ba46
description: Create multiple product assortments depending on your requirements.
products:
  - Consumer Goods
release: "264"
---
# Create Product Assortments

Create multiple product assortments depending on your requirements.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117613e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117613e66 ">To create a product assortment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117613e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Assortments**.
2. Click **New**.
3. Enter the name and description for the planning assortment list.
4. Select a template with the Planning Assortment List record type.
5. Select the dates that define the validity period of the planning assortment list.
6. Save your changes.
7. Add customers to the planning assortment list.
    1. Search and select a customer.
        
        You can select only one customer if you selected Exactly One in the Customer Multiplicity field on the assortment template.
    2. Click **Create Product Assortment**.
8. Add a product category to the planning assortment list.
    1. Click **Related**.
    2. Click **New** next to the Product Assortment Categories related list.
    3. Select the product category.
        
        You can add multiple categories to a planning assortment list.
    4. Save your changes.
9. Add products to the planning assortment list.
    1. Click **Products**.
    2. Click **Add**.
    3. Select multiple products, and then click **Add Products**.
        
        Use filters to narrow down the list of products shown.
    4. Enter the product’s validity period for the product assortment list.
    5. Save your changes.