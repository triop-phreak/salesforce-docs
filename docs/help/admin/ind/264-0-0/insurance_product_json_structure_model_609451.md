---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd915d61c0580b87de71d9bd23572aaef7852f59a1892ad61f283ec979807d94
title: Product JSON Structure Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_product_json_structure_model_609451.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_product_json_structure_model_609451.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f466476da85d2f3c35521f72bed44ab01cdf98bd31dbcb4752697023136fb81c
description: The product JSON object provides a portable product data object for runtime use between services and templates.
products:
  - Insurance
release: "264"
---
# Product JSON Structure Model

The product JSON object provides a portable product data object for runtime use between services and templates.

Many Vlocity insurance services are built to input and/or output product data objects. The product object definition is a map of a product as designed in Vlocity by a product administrator. Each product JSON object includes product data, attributes, child products, and service-specific data.

A product JSON's basic structure looks like this:

![Product JSON Structure Model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/productjsonstructure_wholeprod.png)

## Product- and Service-Specific Data

Product data with service-specific data looks like this:

![Example JSON](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/productjsonstructure_prodservice.png)

Many services add data to the product object as part of its action.

Attributes data is organized by attribute category. Each attribute category contains data about the category and an object with an array of attributes directly associated to the product.

Some services can take data added to the product object.

For example, the `createUpdatePolicy` service can take an `additionalFields` JSON in the product object. The `additionalFields` JSON is a listing of field key/value pairs that it sets when creating or updating the product record.

Each service has a list of specific data it takes in or adds to the product object as part of its input or output JSON.

## Attributes

Attributes help define a product. All the attributes for a product are stored in an object within an `attributeCategories` key. This object’s definition is the same whether it's for root products or child products. It only contains attributes associated to that specific product or child product.

The attribute array is organized by attribute category. Each attribute category object in the array contains one or more attribute objects in the record array of the `productAttributes` object.

Each attribute object in the array contains the attribute data defined by the attribute assignment record for the specific product attribute relationship in the product definition.

An attribute object contains attribute data that defines the attribute. For configurable attributes, the attribute object can contain a single value or sets of values in an array of values objects. Configurable attributes have the `readonly` value set to `false`. Each attribute has a `userValue` that is the value used for rating if it's mapped.

Rules associated to the attribute or values are added in an array of rules objects in a rules node.

An attribute category with attribute data looks like this:

![Example JSON for Attribute](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/productjsonstructure_attributes.png)

## Child and (grand)child Products

Child products are associated to root parent products or to first-level child products, they're never standalone. Coverage spec, insured item spec, insured party spec, and rating facts product types are examples of child products.

You can find the record type of a child product in `RecordTypeName__c` of the child product object. Child products use the same product object structure as the root product, but they are defined differently based on their intended usage. Also, coverage spec child products include an `isOptional` key/value pair that's exposed in the product administration UI for child products, but not for the root product.

Starting with the Vlocity Insurance Summer '18 release, child products include pricingFormula\_\_c.

Starting with Vlocity Insurance/Vlocity Health Summer '18 release, the product structure supports the following structure:

Child and grandchild products now include instanceKey fields. Each instanceKey describes a unique instance of an insured item in a policy that includes multiple insured items.

- Root product
    
    - Child product
        
        - (Grand)Child product
            
            Grandchild products are called childProducts, but the records are nested inside the first-level child product they are associated with.

Child and grandchild products now include instanceKey fields. Each instanceKey describes a unique instance of an insured item in a policy that includes multiple insured items.

(Grand)Child product records and their attribute records are structured the same way as first-level child products and root products. They include a `parentInstanceKey` field that ties them to the instance of the first-level child product they're associated with.

The child product structure looks like this:

![Example JSON Child Product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/productjsonstructure_childprod.png)

## Keys Catalog

The following are lists of the most common keys organized by type.

Many fields are pulled directly from the object in Salesforce, which are specified in the description. Most Salesforce object field names equal the name of the key and are also specified in the description. In Salesforce, the field is prefaced by the namespace `<namespace>__<fieldname>`, for example `vlocityins__isConfigurable`.

## Product

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21460e247">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21460e253">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>additionalFields</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Object that contains key/value pairs of any product fields that are
                not part of the service. An optional addition used for input to
                Create/Update services.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>attributeCategories</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Attribute category records data structure, which contains a records
                array of attribute categories. Each category contains an array of attributes
                data.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>CalculatedPriceData</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">The JSON data produced by the calculation procedure or Integration
                Procedure.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>childProducts</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Child product records data structure, which contains records array of
                child products. Possible record types include coverage spec, insured item
                spec, and rating fact spec.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>Description</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Product2 field</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>displaySequence</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>Family</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Product2 field</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>Id</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Product2 field</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>ImageId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Product2 field pulled from
                <code>product2.Attachment</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>instanceKey</code></pre>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Identifies the specific instance of the insured item.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;"><code>IsConfigurable</code>__c</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Product2 field</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>isOptional</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;"><code>ProductChildItem__c</code> field is <code>Optional__c</code>,
                used in coverage spec product records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>IsRecommended__c</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Product2 field</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>LineOfBusiness__c</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Product2 field</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>Name</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Product2 field</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>parentInstanceKey</code></pre>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">The instance key of a (grand)child product's parent
                product.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>Price</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Calculated using the formula in <code>PricingFormula__c</code> or
                <code>PricingSource__c</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>priceDiff</code></pre>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">The difference between the existing policy price and the new
                calculated price.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>PricingFormula__c</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Product2 field</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>ProductCode</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Product2 field</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>productId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Salesforce record ID of the product</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>rawPriceData</code></pre>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">This node is included when the remote option
                <code>includeRawCalculationResult</code> is set to
                <code>true</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>RecordTypeName__c</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Product, CoverageSpec, InsuredItemSpce, or RatingFactSpec</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>SubType__c</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Product2 field</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>Term__c</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Product2 field</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>TotalInsuredFormula__c</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Product2 field</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>totalPremiumForTermDiff</code></pre>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">The difference between the original total premium for term and the sum
                between the total premium for term of the new policy version and the updated
                premium for term of the old policy version</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>totalSumInsured</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Calculated using the formula in
                <code>TotalInsuredFormula__c</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e247 ">
              <p style="margin-bottom:0;">
                <code>Type__c</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e253 ">
              <p style="margin-bottom:0;">Product2 field</p>
            </td>

          </tr>
        </tbody>
      </table>

## Attribute

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21460e811">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21460e817">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e811 ">
              <p style="margin-bottom:0;">
                <code>Code__c</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e817 ">
              <p style="margin-bottom:0;">Attribute category field</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e811 ">
              <p style="margin-bottom:0;">
                <code>displaySequence</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e817 ">
              <p style="margin-bottom:0;">Attribute category field</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e811 ">
              <p style="margin-bottom:0;">
                <code>Id</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e817 ">
              <p style="margin-bottom:0;">Attribute category field</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e811 ">
              <p style="margin-bottom:0;">
                <code>Name</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e817 ">
              <p style="margin-bottom:0;">Attribute category field</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e811 ">
              <p style="margin-bottom:0;">
                <code>productAttributes</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e817 ">
              <p style="margin-bottom:0;">Product attributes records data object, contains records array of
                attribute objects.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Values

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

The values array is stored in the `ValidValuesData__c` in the attribute assignment object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21460e945">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21460e951">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e945 ">
              <p style="margin-bottom:0;">
                <code>disabled</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e951 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e945 ">
              <p style="margin-bottom:0;">
                <code>id</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e951 ">
              <p style="margin-bottom:0;">Sequencing id of value data object within the values
                array.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e945 ">
              <p style="margin-bottom:0;">
                <code>label</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e951 ">
              <p style="margin-bottom:0;">Display label for the UI.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e945 ">
              <p style="margin-bottom:0;">
                <code>readonly</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e951 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e945 ">
              <p style="margin-bottom:0;">
                <code>rules</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e951 ">
              <p style="margin-bottom:0;">Array of rules objects.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e945 ">
              <p style="margin-bottom:0;">
                <code>value</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e951 ">
              <p style="margin-bottom:0;">The actual value the label represents.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Rules

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

The rules array is stored in the `RuleData__c` in the attribute assignment object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21460e1090">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21460e1096">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e1090 ">
              <p style="margin-bottom:0;">actions</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e1096 ">
              <p style="margin-bottom:0;">Definition of the action.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e1090 ">
              <p style="margin-bottom:0;">expression</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e1096 ">
              <p>An expression that is evaluated as follows:</p>
              <p>True: Trigger
                the action for the rule.</p>
              <p style="margin-bottom:0;">False: No action is
                triggered.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e1090 ">
              <p style="margin-bottom:0;">message</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e1096 ">
              <p>For rules of type message, this value contains</p>
              <ul>
                <li>
                  <p>Text of the message to display</p>
                </li>

                <li>
                  <p>Message code</p>
                </li>

                <li>
                  <p>Message severity</p>
                </li>

              </ul>
              <p style="margin-bottom:0;">The severity determines how the message
                displays.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e1090 ">
              <p style="margin-bottom:0;">rule type</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e1096 ">
              <p>Three rule types are supported:</p>
              <ul>
                <li>
                  <p>Hide</p>
                </li>

                <li>
                  <p>Message</p>
                </li>

                <li>
                  <p>SetValue</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e1090 ">
              <p style="margin-bottom:0;">value expression</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21460e1096 ">
              <p>Enter <code>valueExpression</code> as the key.</p>
              <p style="margin-bottom:0;">For value,
                enter a valid <samp class="parmname">%valueExpression%</samp>.</p>
            </td>

          </tr>
        </tbody>
      </table>