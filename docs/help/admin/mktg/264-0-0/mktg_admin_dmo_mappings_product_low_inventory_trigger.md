---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cebfeeed229e29c6750517d63b414365a144e99ace2619ffb95855edf86c44cc
title: DMO Mappings for Product Low Inventory Trigger
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_dmo_mappings_product_low_inventory_trigger.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_dmo_mappings_product_low_inventory_trigger.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 997773806b46b8f8f7a5c916e8c8a8785b9b047c9d57efa8b0ec77354829f89d
description: For the product low inventory trigger, map catalog, profile, engagement, and contact point DMOs with your customer data.
products:
  - Marketing
release: "264"
---
# DMO Mappings for Product Low Inventory Trigger

For the product low inventory trigger, map catalog, profile, engagement, and contact point DMOs with your customer data.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

This table lists all the DMOs to be mapped for the product low inventory trigger.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66528e53">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66528e56">Data Model Object (DMO)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66528e59">Required Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e53 ">Contact Point</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e56 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-contact-point-email-dmo.html" target="_blank">Contact Point Email DMO</a>
              (<code>ssot__ContactPointEmail__dlm</code>) (when the channel is
              selected)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e59 ">
              <ul>
                <li>Email Address (<code>ssot__EmailAddress__c</code>)</li>

                <li>Party (<code>ssot__PartyId__c</code>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e53 ">Contact Point</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e56 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-contact-point-phone-dmo.html" target="_blank">Contact Point Phone DMO</a>
              (<code>ssot__ContactPointPhone__dlm</code>) (when the channel is
              selected)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e59 ">
              <ul>
                <li>Party (<code>ssot__PartyId__c</code>)</li>

                <li>Telephone Number (<code>ssot__TelephoneNumber__c</code>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e53 ">Profile</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e56 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-individual-dmo.html" target="_blank">Individual DMO</a>
              (<code>ssot__Individual__dlm</code>)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e59 ">
              <ul>
                <li>First Name (<code>ssot__FirstName__c</code>)</li>

                <li>Individual ID (<code>ssot__Id__c</code>)</li>

                <li>Last Name (<code>ssot__LastName__c</code>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e53 ">Engagement</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e56 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-product-browse-engagement-dmo.html" target="_blank">Product Browse Engagement DMO</a>
              (<code>ssot__ProductBrowseEngagement__dlm</code>)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e59 ">
              <ul>
                <li>Engagement Channel Action
                  (<code>ssot__EngagementChannelActionId__c</code>)</li>

                <li>Engagement Date Time (<code>ssot__EngagementDateTm__c</code>)</li>

                <li>Individual (<code>ssot__IndividualId__c</code>)</li>

                <li>Product (<code>ssot__ProductId__c</code>)</li>

                <li>Product Browse Engagement ID (<code>ssot__Id__c</code>)</li>

                <li>Product Image URL (<code>ssot__ProductImageURL__c</code>)</li>

                <li>Product Quantity (<code>ssot__ProductQuantity__c</code>)</li>

                <li>Product View URL (<code>ssot__ProductViewURL__c</code>)</li>

                <li>Web Store (<code>ssot__WebStoreId__c</code>)</li>

                <li>Website (<code>ssot__WebsiteId__c</code>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e53 ">Product Master</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e56 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.html" target="_blank">Product DMO</a>
              (<code>ssot__Product__dlm</code>)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e59 ">
              <ul>
                <li>Primary Product Category
                  (<code>ssot__PrimaryProductCategory__c</code>)</li>

                <li>Primary Product Image URL
                  (<code>ssot__PrimaryProductImageUrl__c</code>)</li>

                <li>Primary Product Subcategory Name
                  (<code>ssot__PrimaryProductSubCategoryName__c</code>)</li>

                <li>Product ID (<code>ssot__Id__c</code>)</li>

                <li>Product Name (<code>ssot__Name__c</code>)</li>

                <li>Product SKU (<code>ssot__ProductSKU__c</code>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e53 ">Engagement</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e56 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-sales-order-dmo.html" target="_blank">Sales Order DMO</a>
              (<code>ssot__SalesOrder__dlm</code>)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e59 ">
              <ul>
                <li>Order Start Date (<code>ssot__OrderStartDate__c</code>)</li>

                <li>Sales Order ID (<code>ssot__Id__c</code>)</li>

                <li>Sold To Customer (<code>ssot__SoldToCustomerId__c</code>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e53 ">Engagement</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e56 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-sales-order-product-dmo.html" target="_blank">Sales Order Product DMO</a>
              (<code>ssot__SalesOrderProduct__dlm</code>)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e59 ">
              <ul>
                <li>Product (<code>ssot__ProductId__c</code>)</li>

                <li>Sales Order (<code>ssot__SalesOrderId__c</code>)</li>

                <li>Sales Order Product ID (<code>ssot__Id__c</code>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e53 ">Catalog</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e56 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-storeproductsummarydmo-dmo.html" target="_blank">Store Product Summary DMO</a>
              (<code>ssot__StoreProductSummary__dlm</code>)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d66528e59 ">
              <ul>
                <li>Available Inventory Quantity
                  (<code>ssot__AvailableInventoryQuantity__c</code>)</li>

                <li>Currency (<code>ssot__Currency__c</code>)</li>

                <li>ID (<code>ssot__Id__c</code>)</li>

                <li>Image URL (<code>ssot__ImageUrl__c</code>)</li>

                <li>Last Modified Date Time (<code>ssot__LastModifiedDateTime__c</code>)</li>

                <li>Locale Code (<code>ssot__LocaleCode__c</code>)</li>

                <li>Price Amount (<code>ssot__PriceAmount__c</code>)</li>

                <li>Product ID (<code>ssot__ProductId__c</code>)</li>

                <li>Product SKU (<code>ssot__ProductSKU__c</code>)</li>

                <li>Product URL (<code>ssot__ProductUrl__c</code>)</li>

                <li>Store Reference Object (<code>ssot__StoreReferenceObjectId__c</code>)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>