---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 424ea855c0f1c0a5576ef96de6c7faa84117745cc400555b5fc5e0742be86f90
title: Add Product Selector Groups to Order Templates (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_assign_product_selector_order_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_assign_product_selector_order_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f357a0aba60abb0c117ebac03a178e9814ae4ec9f1cd2c58c620c6589d661460
description: Product selector groups define how to show products in an order disposal list when orders are created on mobile devices. The groups also determine item view filters shown in a disposal list.
products:
  - Consumer Goods
release: "264"
---
# Add Product Selector Groups to Order Templates (Enhanced Model)

Product selector groups define how to show products in an order disposal list when orders are created on mobile devices. The groups also determine item view filters shown in a disposal list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86485e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86485e64 ">To assign product selector groups to order templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86485e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Order Templates**.
2. Select a template.
3. In the Product Selector Groups related list, click **New**.
4. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86485e125">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86485e127">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d86485e125 d86485e127 ">Identification</td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d86485e125 ">Level 1</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86485e127 ">
                  <p>Product groups shown in order item list and item view filter in an order disposal
                    list. </p>
                  <ul>
                    <li>All</li>
                    <li>Basket</li>
                    <li>New</li>
                    <li>Promotion</li>
                    <li>Category</li>
                    <li>Sub Category</li>
                    <li>Brand</li>
                    <li>History</li>
                    <li>Out of Stock</li>
                  </ul>
                  <p>The options used to define the item view filters are:</p>
                  <ul>
                    <li>All</li>
                    <li>Basket</li>
                    <li>New</li>
                    <li>Promotion</li>
                    <li>History</li>
                    <li>Out of Stock</li>
                  </ul>
                  <p>The options used to define product groups shown in an order item list are:</p>
                  <ul>
                    <li>Category</li>
                    <li>Sub Category</li>
                    <li>Brand</li>
                  </ul>
                  <p style="margin-bottom:0;">For an order template, you can't create multiple records with the same Level 1
                    value.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d86485e125 ">Level 2</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86485e127 ">
                  <p>Sublevels shown in an order item list. The field is relevant only if the Level 1
                    field is set to Promotion, Category, Sub Category, or Brand. The options are:</p>
                  <ul>
                    <li>Promotion</li>
                    <li>Category</li>
                    <li>Sub Category</li>
                    <li>Brand</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d86485e125 ">Default</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86485e127 ">Indicates whether an item view filter is the default filter for mobile
                  devices.</td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d86485e125 ">Order Template ID </td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86485e127 ">ID of an order template.</td>
              </tr>
            </tbody>
          </table>The image shows the selected product selector groups in the order disposal list.
    
    ![product selector groups](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_productselectorgroup.png)
5. Save your changes.