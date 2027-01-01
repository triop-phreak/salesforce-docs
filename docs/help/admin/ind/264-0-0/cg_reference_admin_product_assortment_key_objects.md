---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40b49fe06090c41ffb3096f1999b23f293e5cb16b869ca93581345b4a547be62
title: Product Assortment Key Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_product_assortment_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_product_assortment_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d9f4fa2fbf47db4c71129aea3cdecdacc7fa43876b93a6ffb21d2ede0a28606
description: Create and maintain product distribution definitions over various regions or customers within stores by using Product Assortment. Assortments provide continued product distribution, brand awareness, and sales over time.
products:
  - Consumer Goods
release: "264"
---
# Product Assortment Key Objects

Create and maintain product distribution definitions over various regions or customers within stores by using Product Assortment. Assortments provide continued product distribution, brand awareness, and sales over time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

The following diagram shows how the key objects for product assortment management relate to each other.

![Entity relationship diagram showing Account, Assortment, Assortment Product, Product, and related objects for product assortment management](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_productassortment_keyobjects.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56009e74">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56009e77">API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56009e80">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e74 ">Account</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e77 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e80 ">Information on customers with whom you conduct business. An account can
              be a retailer, distributor, wholesaler, or consumer.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e74 ">Assortment</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e77 ">Assortment</td>

            <td data-label="Description" class="slds-cell-wrap" id="cg_reference_admin_product_assortment_key_objects__assortment" style="vertical-align:top;" headers="d56009e80 ">Products that you group for a specific purpose, such as eligibility
              for sale in a specific store. One assortment can have products from various
              categories.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e74 ">Assortment Product</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e77 ">AssortmentProduct</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e80 ">Products part of an assortment based on their saleability. Products are grouped based
              on their validity period. When you associate a product to an assortment, you can mark the
              top-selling products as favorites. You can also enter default quantities for products that
              are ordered in bulk.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e74 ">Job List</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e77 ">cgcloud__Job_List__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e80 ">Associates an activity with a visit template for a particular customer. You create job
              lists mainly for event-driven activities, and add the lists to your visits.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e74 ">Listing Module</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e77 ">cgcloud__Listing_Module__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e80 ">
              <p>Name of the listing module: </p>
              <ul>
                <li>Small</li>
                <li>Medium</li>
                <li>Large</li>
                <li>X-Large</li>
                <li>Kiosk</li>
                <li>Gas Station</li>
              </ul>
              <p style="margin-bottom:0;">Filters a product by category during order-taking.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e74 ">Order Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e77 ">cgcloud__Order_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e80 ">
              <p>Templates to define the characteristics of different types of orders. Examples:</p>
              <ul>
                <li>Standard order template</li>
                <li>Return order template</li>
                <li>Advertising material template</li>
              </ul>
              <p style="margin-bottom:0;">You can configure order templates and create various types of orders. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e74 ">Product</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e77 ">Product2</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e80 ">Product details and related information, such as product parts, product
              conditions, unit of measure, product managers, and warehouses.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e74 ">Product Assortment Category</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e77 ">cgcloud__Product_Assortment_Product_Share__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e80 ">Association of product categories with a product assortment. Use this object to assign
              product categories to a product assortment.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e74 ">Product Assortment Customer</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e77 ">StoreAssortment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e80 ">Accounts in the trade org hierarchy, store, or store group related to a product
              assortment. Child accounts inherit the assortment list of the parent.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e74 ">Product Assortment Order Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e77 ">cgcloud__Product_Assortment_Order_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e80 ">Association between product assortment and order template. Use this object to include
              product assortment information in orders.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e74 ">Product Assortment Store</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e77 ">cgcloud__Product_Assortment_Store__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e80 ">Stores assignments to a valid product assortment done via a batch process that
              represents the listing finding.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e74 ">Product Assortment Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e77 ">cgcloud__Product_Assortment_Template__c </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e80 ">Template to create a product assortment. You can group product assortments by using
              the sales org that is assigned to the product assortment template.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e74 ">Product Listing Module</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e77 ">cgcloud__Product_Listing_Module__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e80 ">
              <p>You can use product listing modules to filter products based on product categories, such
                as beverages or snacks, and module definitions of the store.</p>
              <p style="margin-bottom:0;">Product listing modules differentiate between different store formats from a trade org
                chain. You can meet the customer’s assortment needs with just one assortment list by using
                product listing modules. For example, you can create a product listing module for products
                sold only in hypermarkets but not in supermarkets.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e74 ">Store Assortment</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e77 ">StoreAssortment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56009e80 ">Association of an assortment to an account (trade organization or store). Use this
              object to assign an assortment to an account.</td>

          </tr>
        </tbody>
      </table>