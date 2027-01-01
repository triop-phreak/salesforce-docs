---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 109f6fbc6f41f80cfbfb575102a26427a99b552bbf4f9b83db80ca30ea87ebcc
title: Create an Assortment Template (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_prod_assort_temp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_prod_assort_temp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c24d8917fa1c73fe4082328f4b10f4deb614ffbc7fca8adc19fbb510aedf403
description: Create product assortment templates to group products or product groups.
products:
  - Consumer Goods
release: "264"
---
# Create an Assortment Template (Enhanced Model)

Create product assortment templates to group products or product groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15669e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15669e64 ">To create assortment templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15669e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Product Assortment Templates**, and then click **New**.
2. Select **Planning Assortment List**.
3. Click **Next**.
4. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15669e138">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15669e141">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d15669e138 d15669e141 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15669e138 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15669e141 ">Name of the product assortment template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15669e138 ">Active</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15669e141 ">Indicates whether a template is active. Only active templates are available for
                  creating product assortments.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15669e138 ">Consider for APL Generation</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15669e141 ">Indicates whether a product assortment created is considered while generating
                  account product list.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15669e138 ">Customer Multiplicity</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15669e141 ">Number of customers that you can assign to a product assortment. For planning
                  assortment lists, the only possible value is Exactly One.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15669e138 ">Record Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15669e141 ">
                  <p>The selected product assortment template type. The values are:</p>
                  <ul>
                    <li>Assortment List</li>
                    <li>Customer Selling Assortments</li>
                    <li>Planning Assortment List</li>
                    <li>Sales Document Assortments</li>
                  </ul>
                  <p>The
                    products in the orders are prepopulated based on the record type
                    selected.</p>
                  <p style="margin-bottom:0;">For
                    example, you can prepopulate products from a product assortment list by selecting
                    Assortment List.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15669e138 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15669e141 ">Sales org of the product assortment template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15669e138 ">Product Level</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15669e141 ">
                  <p>Product level of a product assortment template. If a product level is defined, you
                    can add only products of that level to a product assortment created using this template.
                    The options are:</p>
                  <ul>
                    <li>Category</li>
                    <li>Sub Category</li>
                    <li> Brand</li>
                    <li>Sub Brand</li>
                    <li>Product Price Group</li>
                    <li>Product</li>
                  </ul>
                  <p style="margin-bottom:0;">For the Planning Assortment List record type, the default value is Product.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d15669e138 d15669e141 ">Description</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15669e138 ">Description Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15669e141 ">Description of a product assortment template in the languages configured for the
                  sales org.</td>

              </tr>
            </tbody>
          </table>
5. Save your changes.