---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8b82ce73805bdfabc23f91f85d41b50b2b03d1a1d1410d7c6b691c749ea9d2d
title: Enable Data Governance Permissions for Data 360 for B2B Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_datacloud_governance.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_datacloud_governance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 602a20ad8444827bb5938ed109626396040549df8f9a6692b233d2faed9172af
description: To use Data 360 Data Governance features for Data 360 for B2B, you need to grant access to the impacted objects according to an access policy.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Enable Data Governance Permissions for Data 360 for B2B Objects

To use Data 360 Data Governance features for Data 360 for B2B, you need to grant access to the impacted objects according to an access policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

You can select from either attribute-based access control (ABAC) or role-based access control (RBAC). This gives you more granular control over your users access to data. Follow instructions in [Grant Access to Data 360 Objects](http://sfdc.co/dc-objects) to assign these objects to an available policy.

## Associated Data 360 Objects

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:39.8406374501992%">
          <col style="width:60.1593625498008%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34167e86">Object Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34167e89">Name</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" rowspan="25" style="vertical-align:top;" headers="d34167e86 ">Data Lake Objects (DLOs)</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">BundleProduct</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">Cart</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">CartItem</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">Catalog</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ContactPointAddress</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ContactPointEmail</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ContactPointPhone</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">CustomAttributeDefinitions</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">CustomerProfile</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">Error</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">GoodsProduct</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">Identity</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">MasterProduct</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">Order</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">PartyIdentification</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">Product</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ProductCatalog</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ProductCategory</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ProductCategoryProduct</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ProductOption</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ProductOptionValue</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ProductProductOption</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">SalesOrderCustomer</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">Search</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">UserEngagement</td>

          </tr>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" rowspan="59" style="vertical-align:top;" headers="d34167e86 ">Data Model Objects (DMOs)</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">Account</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">BundleProduct</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ContactPointAddress</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ContactPointEmail</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ContactPointPhone</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">Coupon</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">CouponDefinition</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ErrorEngagement</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">FulfillmentOrder</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">FulfillmentOrderProduct</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">FulfillmentOrderProductPriceAdjustment</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">FulfillmentOrderProductTax</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">GoodsProduct</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">Individual</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">Location</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">LocationGroupProductExclusionChange</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">LocationGroupProductInventoryChange</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">LocationProductInventoryChange</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">MasterProduct</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">OrderDeliveryMethod</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">PartyIdentification</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">PaymentMethod</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">PriceAdjustmentGroup</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ProcessException</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">Product</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ProductAdjustmentGroup</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ProductAttribute</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ProductBrowseEngagement</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ProductCatalog</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ProductCategory</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ProductCategoryAssociation</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ProductCategoryProduct</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ProductOption</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ProductOptionAssociation</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ProductOptionValue</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ProductOrderEngagement</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">Promotion</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ReturnOrder</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ReturnOrderProduct</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ReturnOrderProductPriceAdjustment</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ReturnOrderProductTax</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">SalesChannel</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">SalesOrder</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">SalesOrderChangeLog</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">SalesOrderDeliveryGroup</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">SalesOrderPaymentSummary</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">SalesOrderPriceAdjustment</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">SalesOrderProduct</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">SalesOrderProductPriceAdjustment</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">SalesOrderProductTax</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">SchemaRegistry</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ShoppingCartEngagement</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">ShoppingCartProductEngagement</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">Tax</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">WebSearchEngagement</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">WebsiteEngagement</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">WebStore</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">WebStoreNetwork</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e89 ">WebStoreProductCatalog</td>

          </tr>
        </tbody>
      </table>

If you have more than one data space, you must grant access to objects in each data space. Object names in non-default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.