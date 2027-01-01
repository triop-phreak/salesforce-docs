---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 161d181f80ce9601145688616bbf3a39e1376fa4cab2b1b0f356e2798e082ef5
title: DMO Mappings for Product Price Drop Trigger
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_dmo_mappings_product_price_drop_triggers.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_dmo_mappings_product_price_drop_triggers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5d2996ca54d29676e2db26938d21244572b2c187ae6e1218ed09bb0f3ab019b
description: For the product price drop trigger, map catalog, profile, engagement, and contact point DMOs with your customer data.
products:
  - Marketing
release: "264"
---
# DMO Mappings for Product Price Drop Trigger

For the product price drop trigger, map catalog, profile, engagement, and contact point DMOs with your customer data.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

This table lists all the DMOs to be mapped for the product price drop trigger and also specifies whether a specific value is required for a particular field.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71777e55">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71777e58">Data Model Object (DMO)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71777e61">Required Fields</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71777e64">Field with specific value used for filtration</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e55 ">Contact Point</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e58 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-contact-point-email-dmo.html" target="_blank">Contact Point Email DMO</a>
              (<code>ssot__ContactPointEmail__dlm</code>) (when the channel is
              selected)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e61 ">
              <ul>
                <li>Email Address (<code>ssot__EmailAddress__c</code>)</li>

                <li>Party (<code>ssot__PartyId__c</code>)</li>

              </ul>
            </td>

            <td data-label="Field with specific value used for filtration" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e64 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e55 ">Contact Point</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e58 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-contact-point-phone-dmo.html" target="_blank">Contact Point Phone DMO</a>
              (<code>ssot__ContactPointPhone__dlm</code>) (when the channel is
              selected)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e61 ">
              <ul>
                <li>Party (<code>ssot__PartyId__c</code>)</li>

                <li>Telephone Number (<code>ssot__TelephoneNumber__c</code>)</li>

              </ul>
            </td>

            <td data-label="Field with specific value used for filtration" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e64 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e55 ">Profile</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e58 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-individual-dmo.html" target="_blank">Individual DMO</a>
              (<code>ssot__Individual__dlm</code>)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e61 ">
              <ul>
                <li>First Name (<code>ssot__FirstName__c</code>)</li>

                <li>Individual ID (<code>ssot__Id__c</code>)</li>

                <li>Last Name (<code>ssot__LastName__c</code>)</li>

              </ul>
            </td>

            <td data-label="Field with specific value used for filtration" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e64 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e55 ">Engagement</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e58 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-product-browse-engagement-dmo.html" target="_blank">Product Browse Engagement DMO</a>
              (<code>ssot__ProductBrowseEngagement__dlm</code>)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e61 ">
              <ul>
                <li>Engagement Channel Action
                  (<code>ssot__EngagementChannelActionId__c</code>)</li>

                <li>Engagement Date Time (<code>ssot__EngagementDateTm__c</code>)</li>

                <li>Product Browse Engagement ID (<code>ssot__Id__c</code>)</li>

                <li>Individual (<code>ssot__IndividualId__c</code>)</li>

                <li>Product (<code>ssot__ProductId__c</code>)</li>

                <li>Product Image URL (<code>ssot__ProductImageURL__c</code>)</li>

                <li>Product Price Amount (<code>ssot__ProductPriceAmount__c</code>)</li>

                <li>Product View URL (<code>ssot__ProductViewURL__c</code>)</li>

                <li>Web Store (<code>ssot__WebStoreId__c</code>)</li>

                <li>Website (<code>ssot__WebsiteId__c</code>)</li>

              </ul>
            </td>

            <td data-label="Field with specific value used for filtration" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e64 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e55 ">Product Master</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e58 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.html" target="_blank">Product DMO</a>
              (<code>ssot__Product__dlm</code>)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e61 ">
              <ul>
                <li>Product ID (<code>ssot__Id__c</code>)</li>

                <li>Product Name (<code>ssot__Name__c</code>)</li>

                <li>Primary Product Category
                  (<code>ssot__PrimaryProductCategory__c</code>)</li>

                <li>Primary Product Image URL
                  (<code>ssot__PrimaryProductImageUrl__c</code>)</li>

                <li>Primary Product Subcategory Name
                  (<code>ssot__PrimaryProductSubCategoryName__c</code>)</li>

                <li>Product SKU (<code>ssot__ProductSKU__c</code>)</li>

              </ul>
            </td>

            <td data-label="Field with specific value used for filtration" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e64 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e55 ">Engagement</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e58 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-sales-order-dmo.html" target="_blank">Sales Order DMO</a>
              (<code>ssot__SalesOrder__dlm</code>)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e61 ">
              <ul>
                <li>Order Start Date (<code>ssot__OrderStartDate__c</code>)</li>

                <li>Sales Order ID (<code>ssot__Id__c</code>)</li>

                <li>Sold To Customer (<code>ssot__SoldToCustomerId__c</code>)</li>

              </ul>
            </td>

            <td data-label="Field with specific value used for filtration" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e64 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e55 ">Engagement</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e58 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-sales-order-product-dmo.html" target="_blank">Sales Order Product DMO</a>
              (<code>ssot__SalesOrderProduct__dlm</code>)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e61 ">
              <ul>
                <li>Product (<code>ssot__ProductId__c</code>)</li>

                <li>Sales Order (<code>ssot__SalesOrderId__c</code>)</li>

                <li>Sales Order Product (<code>ssot__Id__c</code>)</li>

              </ul>
            </td>

            <td data-label="Field with specific value used for filtration" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e64 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e55 ">Catalog</td>

            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e58 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-storeproductsummarydmo-dmo.html" target="_blank">Store Product Summary DMO</a>
              (<code>ssot__StoreProductSummary__dlm</code>)</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e61 ">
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

            <td data-label="Field with specific value used for filtration" class="slds-cell-wrap" style="vertical-align:top;" headers="d71777e64 "><code>ProductId </code>, <code>Locale</code></td>

          </tr>
        </tbody>
      </table>