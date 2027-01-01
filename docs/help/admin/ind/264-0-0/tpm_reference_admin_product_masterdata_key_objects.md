---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3a654212b15eec01f5ef48f68160b2ce51d209380f13653f96f58f5753b9efd
title: Main Objects in Product Master
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_admin_product_masterdata_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_product_masterdata_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42b66e3c5235d711c4cdc923b079b7295c9388efe4687f10f3dc7245d44db0d0
description: Product Master objects contain details of all sellable products, advertising material, and competitor products. Products in a promotion are defined through the product resolution using various product filter expressions.
products:
  - Consumer Goods
release: "264"
---
# Main Objects in Product Master

Product Master objects contain details of all sellable products, advertising material, and competitor products. Products in a promotion are defined through the product resolution using various product filter expressions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

The image shows the objects to manage product information.

![Objects under Product Master](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/CG_TPM_DataModel2_MasteDataProduct.png)

This table lists the main objects in Product Master.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63347e83">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63347e86">API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63347e89">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e83 ">Account</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e86 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e89 ">Stores information about your customers. An account can be a retailer,
              distributor, wholesaler, or consumer.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e83 ">Advanced Promotions</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e86 ">cgcloud__Promotion__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e89 ">Stores information on agreements between the manufacturer and the customer to
              increase the revenue and market share of products by using promotions. For example,
              a mega event or back-to-school promotions with tactics such as Temporary Price
              Reductions (TPR), coupons, or in-store displays.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e83 ">Product Condition</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e86 ">cgcloud__Product_Condition__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e89 ">Conditions that determine products' price for orders. Define multiple
              conditions for a product based on the price type (factory, consumer), price list
              type (wholesaler, direct customer), and value (percentage or amount).</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e83 ">Product Hierarchy</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e86 ">cgcloud__Product_Hierarchy__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e89 ">
              <p>Stores the parent-child relationship between products. The hierarchy has levels
                such as category, subcategory, brand, or flavor. Product Hierarchy is necessary to
                aggregate (at parent level) and segregate (at child level) products in Account
                P&amp;L, business plan, and trade calendar.</p>
              <p style="margin-bottom:0;">Use both the hierarchical and
                nonhierarchical characteristics, such as size, container, and package, to filter
                products in the promotions, trade calendar, and account P&amp;L pages.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e83 ">Product Manager</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e86 ">cgcloud__Product_Category_Share__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e89 ">A user assigned as a product’s manager. A product manager can plan promotions
              for a product.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e83 ">Product Part</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e86 ">cgcloud__Product_Part__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e89 ">Describes the relationship between products bundled together as a single
              sellable product in a bill of material.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e83 ">Product Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e86 ">cgcloud__Product_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e89 ">Template to create products with similar characteristics. Group products by
              using the sales org selected in the product template.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e83 ">Sales Organization</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e86 ">cgcloud__Sales_Organization__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e89 ">
              <p>Business segments to structure your data and business processes by your
                organizational unit. For example, one sales org for the EMEA region and another
                sales org for the APAC region. </p>
              <p>Base business segmentation on geographical
                territories, product division, or account team.</p>
              <p style="margin-bottom:0;">Each business template is
                associated with a sales org. Records created using the templates are available
                only for the associated sales org. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e83 ">User</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e86 ">User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63347e89 ">User personas assigned to an account for specific business purposes such as
              promotions or fund management. For example, Key Account Manager (KAM), Business
              Admin, or Finance Manager.</td>

          </tr>
        </tbody>
      </table>