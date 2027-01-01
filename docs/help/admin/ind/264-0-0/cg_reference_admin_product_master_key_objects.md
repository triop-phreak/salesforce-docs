---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0383af9e0b47324390d42e532503cf2d985b27f4e3bc5ced9fa343f46aac1df8
title: Product Master Key Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_product_master_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_product_master_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6c08771e7b60b244edc1ac10699a5981e7e722bedd348cfd979c94efadf672d
description: Monitor and manage product information for enhanced business processes with product objects and relationships. Product Master stores the data that you require to identify a product.
products:
  - Consumer Goods
release: "264"
---
# Product Master Key Objects

Monitor and manage product information for enhanced business processes with product objects and relationships. Product Master stores the data that you require to identify a product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

The image shows the objects to manage product information.

![Objects under Product Master](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_productmaster_keyobjects.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52513e74">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52513e77">API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52513e80">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e74 ">Account</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e77 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e80 ">Information on customers with whom you conduct business. An account can
              be a retailer, distributor, wholesaler, or consumer.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e74 ">Asset Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e77 ">cgcloud__Asset_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e80 ">Characteristics that you require to create an asset of a specific
              type. For example, single doors, multiple doors, or mini-fridges are templates to create an
              asset-type refrigerator.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e74 ">Product</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e77 ">Product2</td>

            <td data-label="Description" class="slds-cell-wrap" id="cg_reference_admin_product_master_key_objects__product" style="vertical-align:top;" headers="d52513e80 ">Product details and related information, such as product parts, product
              conditions, unit of measure, product managers, and warehouses.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e74 ">Product Hierarchy</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e77 ">cgcloud__Product_Hierarchy__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e80 ">
              <p>Represents how a manufacturer’s products are organized. </p>
              <p style="margin-bottom:0;">You can create a relationship between two or more product groups, or between a product
                group and one or more products. Within a product hierarchy, you can define child
                and parent products.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e74 ">Product Manager</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e77 ">cgcloud__Product_Category_Share__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e80 ">A product’s active product manager who can plan promotions.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e74 ">Product Part</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e77 ">cgcloud__Product_Part__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e80 ">This object holds the details of the relationship between two products. Describes the
              number of child products under a parent product. The result is a single
              product.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e74 ">Product Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e77 ">cgcloud__Product_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e80 ">Template to create products with similar characteristics. You can group products by
              using the sales org that you assign to the product template.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e74 ">Sales Organization</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e77 ">cgcloud__Sales_Organization__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e80 ">Business segments that you use to structure your data and business
              processes by your organizational unit. You can base business segmentation on
              geographical territories, product division, or account team.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e74 ">Unit of Measure</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e77 ">cgcloud__Unit_of_Measure__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e80 ">Unit of measure for each product. Use this unit to calculate the product quantities
              during order taking.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e74 ">User</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e77 ">User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e80 ">Specific business roles for a sales org. Users conduct retail activities
              based on the defined role (for example: sales rep or supervisor).</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e74 ">User Setting</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e77 ">cgcloud__User_Setting__c</td>

            <td data-label="Description" class="slds-cell-wrap" id="cg_reference_admin_product_master_key_objects__user_setting" style="vertical-align:top;" headers="d52513e80 ">User settings related to an account, visit, calendar, working days,
              and KPI subset. You can personalize the Consumer Goods Offline mobile app by using
              user settings.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e74 ">Warehouse</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e77 ">cgcloud__Warehouse__c</td>

            <td data-label="Description" class="slds-cell-wrap" id="cg_reference_admin_product_master_key_objects__warehouse" style="vertical-align:top;" headers="d52513e80 ">Customer's warehouse details, such as address, location, products, and
              vehicles. You need warehouse details for the sales and delivery processes.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e74 ">Warehouse Product</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52513e77 ">cgcloud__Warehouse_Product__c</td>

            <td data-label="Description" class="slds-cell-wrap" id="cg_reference_admin_product_master_key_objects__warehouse_product" style="vertical-align:top;" headers="d52513e80 ">Products that customer stores in a warehouse.</td>

          </tr>
        </tbody>
      </table>