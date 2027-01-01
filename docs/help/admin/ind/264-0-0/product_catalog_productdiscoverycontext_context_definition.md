---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d51944d7c4663560cfa7da8827f89aeee576bc9943b4c1c393fd4bbf89ff3ed4
title: Nodes and Attributes in the ProductDiscoveryContext Context Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_productdiscoverycontext_context_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_productdiscoverycontext_context_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f674ea8358d90a17ee1475039075fa80bd9ef838eb0993a536b4f9d308010edf
description: The ProductDiscoveryContext context definition contains nodes and attributes that are used by and populated by Product Discovery, pricing procedure, qualification procedure, and object mapping.
products:
  - Revenue Cloud
release: "264"
---
# Nodes and Attributes in the ProductDiscoveryContext Context Definition

The ProductDiscoveryContext context definition contains nodes and attributes that are used by and populated by Product Discovery, pricing procedure, qualification procedure, and object mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

## The ProductDiscoveryContext Context Definition

The ProductDiscoveryContext context definition contains the Catalog, Category, Category Product, Pricing Product, and Account nodes.

![The nodes in the ProductDiscoveryContext context definition.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_productdiscoverycontext.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important The qualification procedure and pricing procedure for product discovery must use the context definition selected on the Product Discovery Settings page.

## Nodes and Attributes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129547e88">Node</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129547e91">Attribute</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129547e94">Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129547e97">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Node" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d129547e88 ">Catalog (Root node)</td>

          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">CatalogId</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The Salesforce ID of the selected catalog.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">CurrentDate</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The user’s current date and time.</td>

        </tr>
        <tr class="">
          <td data-label="Node" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d129547e88 ">Category (Child node of the Catalog node)</td>

          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">CategoryId</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The Salesforce ID of the category selected by the user.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">IsCategoryQualified</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Output</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">
            <p>The value that specifies whether a category is qualified. </p>
            <p style="margin-bottom:0;">The qualification
              procedure populates this value.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">CategoryDisqualifiedReason</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Output</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">
            <p>The reason for category disqualification.</p>
            <p style="margin-bottom:0;">If a category isn’t qualified, the qualification procedure populates this value.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">ParentReference</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">
            <p>A reference to the parent node.</p>
            <p style="margin-bottom:0;">This value is auto-populated.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Node" class="slds-cell-wrap" rowspan="15" style="vertical-align:top;" headers="d129547e88 ">CategoryProduct (Child node of the Category node)</td>

          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">Quantity</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The quantity of a specific product selected by a user.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">IsQualified</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Output</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">
            <p>Specifies whether a product is qualified. </p>
            <p style="margin-bottom:0;">The qualification procedure populates this
              value.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">Reason</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Output</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">
            <p>The reason for product disqualification. </p>
            <p style="margin-bottom:0;">If a product isn’t qualified, the
              qualification procedure populates this value.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">AdditionalProductInformation</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input Output</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">Don’t use this attribute. This attribute is reserved for future use.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">ParentReference</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">
            <p>A reference to the parent node.</p>
            <p style="margin-bottom:0;">This value is auto-populated.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">Id</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The Salesforce ID of the product.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">ProductId</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The Salesforce ID of the product.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">RootProductId</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The Salesforce ID of the root product.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">ParentProductId</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The Salesforce ID of the parent product.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">CategoryId</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">This field isn’t used by default.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">CatalogId</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">This field isn’t used by default.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">Name</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The name of the product.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">Code</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The product code.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">MaxQuantity</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The maximum quantity of the product that can be added.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">MinQuantity</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The minimum quantity of the product that must be added.</td>

        </tr>
        <tr class="">
          <td data-label="Node" class="slds-cell-wrap" rowspan="15" style="vertical-align:top;" headers="d129547e88 ">PricingProduct&nbsp;(Child node of the Category node)</td>

          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">PricingId</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The Product’s Salesforce ID and the product selling model’s Salesforce ID.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">PricingProductId</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The Salesforce ID of the product.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">ProductSellingModelId</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The Salesforce ID of the product selling model.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">ProductQuantity</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The product quantity selected by a user.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">PricebookId</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The Salesforce ID of the price book.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">PricingCurrencyCode</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The currency ISO code of the user’s account or the currency ISO code specified by the
            user.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">UnitPrice</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Output</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The list price of the product based on the product selling model.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">IsDerived</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Output</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">Specifies whether the price of the product is derived from another source, such as a
            product or an asset.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">NetUnitPrice</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Output</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The unit price of the item after applying discounts and before tax calculation.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">SubTotal</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Output</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The total price of the product calculated by using the quantity, net unit price, and
            pricing terms.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">PriceBookEntryId</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Output</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">
            <p>The Salesforce ID of the price book entry. </p>
            <p style="margin-bottom:0;">The pricing procedure populates this
              value.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">PriceWaterFall</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Output</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">
            <p>The ID of the price waterfall. </p>
            <p style="margin-bottom:0;">A price waterfall provides insights into every step
              of the pricing process.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">PricingErrorMessage</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Output</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The message that appears when price calculation errors occur.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">AdditionalPricingInformation</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input Output</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">Don’t use this attribute. This attribute is reserved for future use.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">ParentReference</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">
            <p>A reference to the parent node.</p>
            <p style="margin-bottom:0;">This value is auto-populated.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Node" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d129547e88 ">Account (Root node)</td>

          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">id</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The Salesforce ID of the account.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">AccountId</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The Salesforce ID of the account.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">ContactId</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">The Salesforce ID of the contact.</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e91 ">CurrencyIsoCode</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e94 ">Input Output</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129547e97 ">
            <p>The currency ISO code associated with the account. </p>
            <p style="margin-bottom:0;">This value is auto-populated from
              the account.</p>
          </td>

        </tr>
      </tbody>
    </table>