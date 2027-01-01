---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a1513716b0d6a59d3441e91cf1a6b3732e7ada2c95538c9a5f631887ff4f9cb
title: Main Objects in Product Assortment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_admin_product_assortment_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_product_assortment_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64564c5ff355538e21b3f5ade2571c4365f0fbec9657422117ed1ea98c539e9c
description: Find the key objects, such as Account, Product Assortment, and Sales Org, used to create and maintain product assortments for stores.
products:
  - Consumer Goods
release: "264"
---
# Main Objects in Product Assortment

Find the key objects, such as Account, Product Assortment, and Sales Org, used to create and maintain product assortments for stores.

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

Assortments provide continued product distribution, brand awareness, and sales over time.

A sales manager or KAM maintains product assortments in the desktop version of Salesforce or integrates them via Enterprise Resource Planning (ERP).

The image shows the objects to manage product assortments.

![Objects under Product Assortment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/CG_TPM_DataModel4_ProductAssortmentAuthorizationList.png)

This table lists the main objects in Product Assortment.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12202e90">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12202e93">API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12202e96">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d12202e90 ">Account</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d12202e93 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12202e96 ">Stores information on customers. An account can be a retailer, distributor,
              wholesaler, or consumer.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d12202e90 ">Product Assortment</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d12202e93 ">Assortment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12202e96 ">Stores information on products grouped for a specific purpose, such as eligibility for
              sale in a specific store. One assortment can have products from various product
              categories.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d12202e90 ">Product Assortment Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d12202e93 ">cgcloud__Product_Assortment_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12202e96 ">Template to create product assortments. The sales org that a product assortment is
              available in depends on the sales org of the template that’s used to create the product
              assortment.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d12202e90 ">Sales Org</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d12202e93 ">cgcloud__Sales_Organization__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12202e96 ">
              <p>Business segments to structure your data and business processes by your organizational
                unit. For example, one sales org for the EMEA region and another sales org for the APAC
                region. </p>
              <p>Base business segmentation on geographical territories, product division, or
                account team.</p>
              <p style="margin-bottom:0;">Each business template is related to a sales org. Records created using
                the templates are available only for the related sales org.</p>
            </td>

          </tr>
        </tbody>
      </table>