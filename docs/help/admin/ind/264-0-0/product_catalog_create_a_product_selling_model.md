---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de0da4022a8e73a4b37a4c676159683aad2bdecd235f0d16d81ba810e92a647d
title: Create a Product Selling Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_create_a_product_selling_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_product_selling_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab6a3b23dd0253bdd0e0477b5836978febf0618dacf1b63a6488834f0ef2c858
description: Create product selling models for your products from the Product Catalog Management home page.
products:
  - Revenue Cloud
release: "264"
---
# Create a Product Selling Model

Create product selling models for your products from the Product Catalog Management home page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73744e41">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73744e41 ">To create product selling models:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73744e41 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management app’s home page, click **Product Selling Models**.
2. On the Product Selling Model list view page, click **New**.
3. In the New Product Selling Model window, specify these details:
    1. The product selling model name.
    2. The selling model type.
    3. If you selected Term-Defined or Evergreen selling model type, enter the length of the term and the unit of time.
        
        To define a one year term-defined product selling model:
        
        - Selling Model Type: Term-Defined
        - Pricing Term: 1
        - Pricing Term Unit: Year
        
        To define a monthly recurring evergreen product selling model:
        
        - Selling Model Type: Evergreen
        - Pricing Term: 1
        - Pricing Term Unit: Month
    4. If you selected the Term-Defined selling model type and want the product to be renewed automatically, select **Automatically Renew Asset by Default**.
        
        When sales reps or customers add a product to a quote or an order, this auto-renewal status is stored in the line item created for the product.
        
        Sales reps and customers can edit the line item to adjust the auto-renewal status.
        
        Transaction Management passes the status to subsequent stages. For example, when sales reps create an order from a quote, the auto-renewal status of quote line items is passed to the corresponding order line items.
    5. Select a status for the selling model.
        
        You can’t change the status of a product selling model back to draft after you’ve set the status to active or inactive.
4. Save your changes.