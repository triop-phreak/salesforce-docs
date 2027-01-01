---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70569664dbd1750decaf6266075d7fd5f87d84cda38668920c09c9a42ed79822
title: Manage Products and Categories in a Sales Agreement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_user_addprod_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_user_addprod_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2154042434a54ebdc7dcc8d8045ec8b92fd4065313f0af117a01af3812f1123b
description: Key account managers can add products or categories to a sales agreement based on the product level of the agreement. After you add products or categories to a sales agreement, you must get the agreement approved. You can also update the products or categories that you add to a draft sales agreement. When a new product line or product category is introduced, or an existing line is expanded to include more products, you can add more products or categories to an activated sales agreement.
products:
  - Manufacturing
release: "264"
---
# Manage Products and Categories in a Sales Agreement

Key account managers can add products or categories to a sales agreement based on the product level of the agreement. After you add products or categories to a sales agreement, you must get the agreement approved. You can also update the products or categories that you add to a draft sales agreement. When a new product line or product category is introduced, or an existing line is expanded to include more products, you can add more products or categories to an activated sales agreement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102723e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102723e72 ">To read and modify sales agreements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102723e72 ">Manufacturing Sales Agreements permission set</td>

          </tr>


        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note Don't delete Sales Agreement Product Schedule records. Deleting them can leave the agreement in an inconsistent state and cause errors the next time you add or update products.

You can create a sales agreement with these product levels.

- Product: Add products to sales agreements with the Product product level. The agreement terms of product-based sales agreements are calculated and shown at the product level.
    - If Sales Agreement Foundations have been set up in Salesforce, you can [add products from price books to sales agreements](https://help.salesforce.com/s/articleView?id=ind.sa_user_addprod_task.htm&release=264.0.0&type=5 "Add products from a price book to a draft or activated sales agreement with the Product product level. Specify the planned revenue and quantity details for each product.").
    - If Revenue Management Features for Sales Agreements have been set up in Salesforce, you can [add products from catalogs to sales agreements and configure the products’ attributes](https://help.salesforce.com/s/articleView?id=ind.sa_user_addprod_task.htm&release=264.0.0&type=5 "Add products from a catalog to a draft or activated sales agreement with the Product product level. Find the best products for your customers by browsing through the products in catalogs, categories, and subcategories. Configure the attributes of the products you add to the sales agreement. Get the rules-based prices for the products and specify their sales prices based on your sales negotiations. You must add unique combinations of products and attributes to a sales agreement."). You can also get the rules-based prices for the products in a sales agreement and the reasons for and insights into the calculations of the prices.
- Category: [Add categories to sales agreements](https://help.salesforce.com/s/articleView?id=ind.sa_user_addprod_task.htm&release=264.0.0&type=5 "Add categories to a draft or activated sales agreement with the Category product level. Specify the planned revenue and quantity details for each category. To add categories to a sales agreement, ensure that categories and catalogs were created in Salesforce.") with the Category product level. A category represents a group of related products. The agreement terms of category-based sales agreements are calculated and shown at the category level.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note You can add up to 1500 products or categories to a sales agreement. To increase the limit, contact Salesforce Customer Support.

## Add Products from a Price Book to a Sales Agreement

Add products from a price book to a draft or activated sales agreement with the Product product level. Specify the planned revenue and quantity details for each product.

1. On a sales agreement record page, from the Sales Agreement Products related list, click ![Quick Actions icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/quick_action.png), and then click **Add Products**.
2. Select the products to be added to the sales agreement.
    
    You can add only 50 products at a time to a sales agreement. Add more than 50 products to a sales agreement in batches of 50. You can add a product multiple times as long as the display name for each instance is unique.
3. Click **Next**.
    
    On the Edit Selected Sales Agreement Products page, you can view the products that are added to the sales agreement. The list price for each product is fetched from the price book associated with the sales agreement.
4. To specify the quantity in decimals, select **Quantity in Decimals**.
5. In the Initial Planned Quantity Value or the Initial Total Quantity field, enter the quantity of the product that you initially plan to sell across the entire duration of the sales agreement.
    
    Use the Initial Planned Quantity Value field to enter integer or decimal values. If you use the Initial Total Quantity field, then you can only enter an integer value.
6. In Sales Price, enter the final price per unit of the product that you want to sell to the customer.
7. Enter the discount percentage that’s applied on the sales price of a product.
8. Enter a display name for the product that's shown in the sales agreement table. If you've added multiple instances of a product, display names must remain unique even across products in the same sales agreement.
    
    If you don't specify a display name, the default name of the product is shown in the sales agreement table.
9. Select **Actuals Calculation Product** to specify the primary product, if there are multiple instances of a product. The selected product is used as the primary product for actuals calculations.
10. Enter other details as needed.
11. Save your changes.

If you add products to an activated sales agreement, you must get your changes approved.

## Add Categories from a Price Book to a Sales Agreement

Add categories to a draft or activated sales agreement with the Category product level. Specify the planned revenue and quantity details for each category. To add categories to a sales agreement, ensure that categories and catalogs were created in Salesforce.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_important.png)

Important For a category-based sales agreement, if you want orders for a product in a category to be considered for actuals calculation, you must select that category as the primary category for the product.

![Set as primary category](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/sa_product_category.png)

1. On a sales agreement record page, from the Sales Agreement Products related list, click ![Quick Actions icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/quick_action.png), and then click **Add Category**.
2. Search for and select the category to be added to the sales agreement.
3. For Sales Price, enter the sum of the prices of all products in the category.
4. To specify the quantity in decimals, select **Quantity in Decimals**.
5. In the Initial Planned Quantity Value or the Initial Total Quantity field, enter the quantity of the category that you initially plan to sell across the entire duration of the sales agreement.
    
    Use the Initial Planned Quantity Value field to enter integer or decimal values. If you use the Initial Total Quantity field, then you can only enter an integer value.
6. In Initial Planned Amount, enter the total amount of all the products in the category that you initially plan to sell across the entire duration of the sales agreement.
    
    After you add the category to the sales agreement, the initial planned amount of each category is equally distributed in each schedule of the sales agreement.
7. Enter the discount percentage that’s applied on the sales price of the category.
8. Enter a display name for the category that's shown in the sales agreement table.
    
    If you don't specify a display name, the default name of the category is shown in the sales agreement table.
9. Save your changes.

If you add categories to an activated sales agreement, you must get your changes approved.

Update the pricing, revenue, and quantity metrics of a category in a draft sales agreement by clicking the **Edit** quick action for the category in the Sales Agreement Product related list on the Sales Agreement record page.

#### See Also

- [Manage the Lifecycle of a Sales Agreement](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_lifecycle.htm&release=264.0.0&type=5 "Track the planned and actual values of agreement terms across the lifecycle of sales agreements—from inception to renewal.")
- [Update Values in Sales Agreement Terms](https://help.salesforce.com/s/articleView?id=ind.sa_user_revisesa_task.htm&release=264.0.0&type=5 "Update individual values at a time or simultaneously update multiple values of a single metric in the agreement terms table. For a draft sales agreement, you can update the agreement term values for all the schedules. For an activated or approved sales agreement, you can update the values for the current schedule, the schedule before the current schedule, and future schedules. When you make updates to an activated sales agreement, its status changes to UnderRevision. After you get the updates approved, the sales agreement is reactivated.")

## Add Products from Catalogs to a Sales Agreement and Configure Product Attributes

Add products from a catalog to a draft or activated sales agreement with the Product product level. Find the best products for your customers by browsing through the products in catalogs, categories, and subcategories. Configure the attributes of the products you add to the sales agreement. Get the rules-based prices for the products and specify their sales prices based on your sales negotiations. You must add unique combinations of products and attributes to a sales agreement.

Ensure that products, categories, catalogs, and attributes have been created in Salesforce.

1. On a sales agreement record page, click **Browse Catalogs**.
    
    All the catalogs from which products can be added to the sales agreement are shown.
2. Select a catalog, and click **Next**.
    
    A window where you can view the list of products in the catalog opens.
3. Find suitable products for your customer.
    1. Browse through the categories and subcategories in the catalog, or view all products in the catalog.
    2. To filter products based on product qualification rules, click ![Filter icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/224_mfg_filter_icon.png), select **Qualified Products** or **Disqualified Products**, and click **Apply**.
    3. To sort the product list by product name, click ![Sort icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_sort_icon.png).
    4. Search for products by their names.
4. View the pricing and attribute details of a product, and configure the product’s attributes.
    1. Click ![Configure icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_configure_icon.png).
    2. If needed, configure the product validation, instant pricing, and other options.
    3. Specify the attributes of the product and select a purchasing option, if needed.
    4. In Quantity, enter the initial total quantity of the product that you plan to sell across the entire duration of the sales agreement.
    5. Click **Save & Exit**.
        
        You get a chance to finalize the details of all products to be added to the sales agreement later.
5. Select the products you want to add to the sales agreement.
    
    You can add only 50 products at a time to a sales agreement. To add more than 50 products to a sales agreement, add the products in batches of 50.
    
    1. To add a single product at a time, specify its initial planned quantity, and click **Add** for that product.
    2. To add multiple products at a time, select the products, specify their initial planned quantities, and click **Add Products**.
    3. To view your product selections, click **View Added Products**.
    4. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example

A key account manager adds three products with attributes to a sales agreement. Two of the products they add to the sales agreement are the same products with different attributes. Here are the details of the products they add.

- 200 units of the Diesel Generator Ultra product with a power output of 2,000 kilowatts
- 300 units of the Diesel Generator Ultra product with a power output of 2,500 kilowatts
- 250 units of the Petrol Generator Ultra product with a power output of 2,000 kilowatts

After the key account manager adds the products to the sales agreement, these three sales agreement product records are created.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:23.201856148491874%">
                <col style="width:26.68213457076566%">
                <col style="width:25.05800464037123%">
                <col style="width:25.05800464037123%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102723e629">Sales Agreement Product Record</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102723e632">Product</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102723e635">Initial Total Quantity</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102723e638">Sales Agreement Product Attributes</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Sales Agreement Product Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d102723e629 ">1</td>

                  <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d102723e632 ">Diesel Generator Ultra</td>

                  <td data-label="Initial Total Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d102723e635 ">200</td>

                  <td data-label="Sales Agreement Product Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d102723e638 "><a name="task_ypg_hwb_d2c__ul_nqg_hwb_d2c"><!-- --></a>
                    <ul id="task_ypg_hwb_d2c__ul_nqg_hwb_d2c">
                      <li>Model: A32</li>

                      <li>Power Output: 2,000 kilowatts</li>

                      <li>Color: Red</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Sales Agreement Product Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d102723e629 ">2</td>

                  <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d102723e632 ">Diesel Generator Ultra</td>

                  <td data-label="Initial Total Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d102723e635 ">300</td>

                  <td data-label="Sales Agreement Product Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d102723e638 "><a name="task_ypg_hwb_d2c__ul_oqg_hwb_d2c"><!-- --></a>
                    <ul id="task_ypg_hwb_d2c__ul_oqg_hwb_d2c">
                      <li>Model: A32</li>

                      <li>Power Output: 2,500 kilowatts</li>

                      <li>Color: Red</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Sales Agreement Product Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d102723e629 ">3</td>

                  <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d102723e632 ">Petrol Generator Ultra</td>

                  <td data-label="Initial Total Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d102723e635 ">250</td>

                  <td data-label="Sales Agreement Product Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d102723e638 "><a name="task_ypg_hwb_d2c__ul_pqg_hwb_d2c"><!-- --></a>
                    <ul id="task_ypg_hwb_d2c__ul_pqg_hwb_d2c">
                      <li>Model: B32</li>

                      <li>Power Output: 2,000 kilowatts</li>

                      <li>Color: Green</li>

                    </ul>
                  </td>

                </tr>
              </tbody>
            </table>

Update the pricing, revenue, and quantity metrics of an individual product in a draft sales agreement by clicking the **Edit** quick action for the product in the Sales Agreement Product related list on the Sales Agreement record page. To get the latest rules-driven price for the products, click **Get Guidance Price**. To view the steps of calculating the price of a product, click **View Price Waterfall**.

View the attribute, pricing, and other key details of products in sales agreements on a pane that opens when you click a product name in a sales agreements table. Or, you can view the Sales Agreement Product Attribute related list on the Sales Agreement Product record page.

If you add products to an activated sales agreement, you must get your changes approved.