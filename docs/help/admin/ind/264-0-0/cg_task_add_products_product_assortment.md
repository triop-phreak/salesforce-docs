---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ab4989960a3258a5f20e088ba7a50a3a415485017abbecd692a9f94aefd2551
title: Add Products to a Product Assortment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_add_products_product_assortment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_add_products_product_assortment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9531fc91d31be3a21b73bf377febe96a9630cefa72a42d3a25a4b95e92b8edcd
description: To create an authorization list, add products to an assortment.
products:
  - Consumer Goods
release: "264"
---
# Add Products to a Product Assortment

To create an authorization list, add products to an assortment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17199e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17199e63 ">To create customer conditions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17199e63 ">
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, find and open **Product Assortments**.
2. Select an assortment.
3. In the Products related list, click **Add**.
4. Search and select one or more products.
    
    Search products by using an option:
    
    - From the Lookup section:
        - To search by product name, select **Name**.
        - To search by using fields of the product object, select **All Fields**, enter the search string, and then click **Go**.
    - Set filters in the Products section:<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17199e144">Filter Criteria</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17199e146">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Filter Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d17199e144 ">Description 1</td>
                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17199e146 ">Product description.</td>
                  </tr>
                  <tr class="">
                    <td data-label="Filter Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d17199e144 ">Product Name</td>
                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17199e146 ">Name of the product.</td>
                  </tr>
                  <tr class="">
                    <td data-label="Filter Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d17199e144 ">GTIN</td>
                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17199e146 ">Global trade item number of the product.</td>
                  </tr>
                  <tr class="">
                    <td data-label="Filter Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d17199e144 ">Product Type</td>
                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17199e146 ">
                      <p>Product type. The options are:</p>
                      <ul>
                        <li>Commodity</li>
                        <li>Service</li>
                        <li>Advertising</li>
                        <li>Empty</li>
                        <li>Asset Type</li>
                        <li>Counting Group</li>
                      </ul>
                    </td>
                  </tr>
                  <tr class="">
                    <td data-label="Filter Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d17199e144 ">Product Level</td>
                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17199e146 ">
                      <p>Product level used for defining product hierarchy. The options are:</p>
                      <ul>
                        <li>Category</li>
                        <li>Sub Category</li>
                        <li>Brand</li>
                        <li>Flavor</li>
                        <li>Package</li>
                        <li>Product</li>
                      </ul>
                      <p style="margin-bottom:0;">This field is populated by the product level selected in the product assortment
                        template and isn't editable.</p>
                    </td>
                  </tr>
                  <tr class="">
                    <td data-label="Filter Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d17199e144 ">Category</td>
                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17199e146 ">Category of a product.</td>
                  </tr>
                </tbody>
              </table>
5. Enter the assignment’s validity period.
6. Click **Add Products**.
7. Save your changes.