---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7ff3bc5aafefe7b6fd24a631020694beacc24adf537e626ba9db392295b49f7
title: DMO Mappings for New Product in High Engagement Category Trigger
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_dmo_mappings_new_product_high_engagement_category_trigger.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_dmo_mappings_new_product_high_engagement_category_trigger.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f467dd0fc8f44ff30e0310863657e004256b2b0a6033e8bc2069247de01cc331
description: For the new product in high engagement category trigger, map profile, engagement, product, catalog, and contact point DMOs with your customer data.
products:
  - Marketing
release: "264"
---
# DMO Mappings for New Product in High Engagement Category Trigger

For the new product in high engagement category trigger, map profile, engagement, product, catalog, and contact point DMOs with your customer data.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

This table lists all the DMOs to be mapped for the new product in high engagement category trigger.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9607e53">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9607e56">Data Model Object (DMO)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9607e59">Required Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e53 ">Profile</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e56 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-individual-dmo.html" target="_blank">Individual DMO</a>
              (<code>ssot__Individual__dlm</code>)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e59 ">
              <ul>
                <li>First Name (<code>ssot__FirstName__c</code>)</li>

                <li>Last Name (<code>ssot__LastName__c</code>)</li>

                <li>Individual ID (<code>ssot__Id__c</code>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e53 ">Engagement</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e56 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-sales-order-dmo.html" target="_blank">Sales Order DMO</a>
              (<code>ssot__SalesOrder__dlm</code>)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e59 ">
              <ul>
                <li>Sold To Customer (<code>ssot__SoldToCustomerId__c</code>)</li>

                <li>Order Start Date (<code>ssot__OrderStartDate__c</code>)</li>

                <li>Web Store Sales Store (<code>ssot__WebStoreSalesStoreId__c</code>)</li>

                <li>Sales Order ID (<code>ssot__Id__c</code>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e53 ">Engagement</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e56 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-sales-order-product-dmo.html" target="_blank">Sales Order Product DMO</a>
              (<code>ssot__SalesOrderProduct__dlm</code>)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e59 ">
              <ul>
                <li>Product (<code>ssot__ProductId__c</code>)</li>

                <li>Sales Order (<code>ssot__SalesOrderId__c</code>)</li>

                <li>Sales Order Product ID (<code>ssot__Id__c</code>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e53 ">Product Master</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e56 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.html" target="_blank">Product DMO</a>
              (<code>ssot__Product__dlm</code>)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e59 ">
              <ul>
                <li>Product ID (<code>ssot__Id__c</code>)</li>

                <li>Product Name (<code>ssot__Name__c</code>)</li>

                <li>Product SKU (<code>ssot__ProductSKU__c</code>)</li>

                <li>Primary Product Category
                  (<code>ssot__PrimaryProductCategory__c</code>)</li>

                <li>Primary Product Subcategory Name
                  (<code>ssot__PrimaryProductSubCategoryName__c</code>)</li>

                <li>Primary Product Image URL
                  (<code>ssot__PrimaryProductImageUrl__c</code>)</li>

                <li>Availability Date (<code>ssot__AvailabilityDate__c</code>)</li>

                <li>Is Active (<code>ssot__IsActive__c</code>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e53 ">Catalog</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e56 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-storeproductsummarydmo-dmo.html" target="_blank">Store Product Summary DMO</a>
              (<code>ssot__StoreProductSummary__dlm</code>)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e59 ">
              <ul>
                <li>Store Product Summary ID (<code>ssot__Id__c</code>)</li>

                <li>Product (<code>ssot__ProductId__c</code>)</li>

                <li>Product SKU (<code>ssot__ProductSKU__c</code>)</li>

                <li>Available Inventory Quantity
                  (<code>ssot__AvailableInventoryQuantity__c</code>)</li>

                <li>Locale Code (<code>ssot__LocaleCode__c</code>)</li>

                <li>Product URL (<code>ssot__ProductUrl__c</code>)</li>

                <li>Store Reference Object (<code>ssot__StoreReferenceObjectId__c</code>)</li>

                <li>Last Modified Date Time (<code>ssot__LastModifiedDateTime__c</code>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e53 ">Contact Point</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e56 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-contact-point-email-dmo.html" target="_blank">Contact Point Email DMO</a>
              (<code>ssot__ContactPointEmail__dlm</code>) (when the channel is
              selected)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e59 ">
              <ul>
                <li>Email Address (<code>ssot__EmailAddress__c</code>)</li>

                <li>Party (<code>ssot__PartyId__c</code>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e53 ">Contact Point</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e56 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-contact-point-phone-dmo.html" target="_blank">Contact Point Phone DMO</a>
              (<code>ssot__ContactPointPhone__dlm</code>) (when the channel is
              selected)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d9607e59 ">
              <ul>
                <li>Telephone Number (<code>ssot__TelephoneNumber__c</code>)</li>

                <li>Party (<code>ssot__PartyId__c</code>)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>