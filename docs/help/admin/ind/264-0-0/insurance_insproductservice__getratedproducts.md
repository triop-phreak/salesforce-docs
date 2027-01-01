---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0d1921ed04dbf88479be3cda8f40c401724e08e23f7fe90d58225afc645b99b
title: InsProductService:getRatedProducts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insproductservice__getratedproducts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedproducts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c42d13bab040f09eab7b3ac970c3b96a6904ecdca183a8d0d566f694833cc974
description: Use this service to get an array of one or more products, priced using rating procedures attached to those products. This service also includes extra features such as tax and fee calculations, filtering, and performance optimization.
products:
  - Insurance
release: "264"
---
# InsProductService:getRatedProducts

Use this service to get an array of one or more products, priced using rating procedures attached to those products. This service also includes extra features such as tax and fee calculations, filtering, and performance optimization.

Class: `InsProductService`

Method: `getRatedProducts`

To use this service, pass it the set of inputs the rating procedure needs to price products. The service returns a filtered array of products and a result JSON from the rating procedure.

## How It Works

1. The service searches Salesforce to retrieve a set of active products that fall within the effective start and end dates. See effectiveDate below for more information.
    
    As part of the query, the services uses the criteria passed in the filter option to get an initial set of products. The data pulled from Salesforce includes the product’s eligibility rules and rating procedure, insured item specs, insured party specs, coverage specs, rating fact specs, and all its attributes.
2. Evaluates each product in the initial set based on its eligibility rules, further reducing the product set.
3. Searches the Input JSON for the `userInputs` key and retrieves the key's value. `userInputs` is the set of input data the rating procedure uses to get the price of the product. The service evaluates this object based on the product rating input mappings to create the input JSON needed by the rating procedure.
    
    You format `userInputs` differently depending on the product definition and the rating configuration. To prevent errors, filter for products that all use the same type of `userInputs` format.
4. Rates each product in the set created in step 2. It calls the product’s associated rating procedure with the input JSON from step 3.
5. Returns an array of product objects with each product's total price and the total insured sum.
    
    Each returned product object also includes the output JSON from the rating procedure as the value of `CalculatedPriceData`. The service also sets `price` and `totalSumInsured` if the formulas are set on the product.
    
    Keep in mind that:
    
    - If a single attribute is set up with both a Set Value attribute rule and a Set Default Value attribute rule, `getRatedProducts` applies only the Set Default Value attribute rule.
    - As a best practice, when you set up attribute rule expressions, don't reference attribute values in lower-level structures.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Rating Options">
        <caption>Rating Options</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d190119e158">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d190119e164">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e158 ">
              <p style="margin-bottom:0;">
                <code>aggByKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e164 ">
              <p>
                <code>PRODUCT.instanceKey</code>
              </p>
              <p>When <code>aggByKey</code> is set, its value is included in the <code>aggregationResult</code> of the calculation procedure, if <code>aggregationResult</code> isn’t empty. (The <code>aggregationResult</code> is usually populated when a calculation procedure has aggregation steps configured).</p>
              <p style="margin-bottom:0;">For example, a car insurance policy that has multiple drivers insured for multiple cars requires <code>aggByKey</code> be passed to the calculation procedure.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e158 ">
              <p style="margin-bottom:0;">
                <code>alwaysCreateInstance</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e164 ">
              <p>Set this option to <code>true</code> for products with multiple child specs in a given level of the hierarchy, no grandchild specs, and only one rating procedure at the root level.</p>
              <p>Omit this option for products that don't meet all these criteria.</p>
              <p style="margin-bottom:0;">To format <code>userInputs</code> for this type of product, see <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_one_rating_procedure_per_product.htm&amp;release=264.0.0&amp;type=5" title="Format InsProductService:getRatedProducts userInputs for products that use a single rating procedure per root product.">One Rating Procedure per Product for getRatedProducts</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e158 ">
              <p style="margin-bottom:0;">
                <code>includeInputKeys</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e164 ">
              <p>A string of comma-separated input keys to include in the output product object, within the <code>CalculatedPriceData</code> object.</p>
              <p style="margin-bottom:0;">Only input keys used by the calculation procedure have a value in the results.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e158 ">
              <p style="margin-bottom:0;">
                <code>rateType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e164 ">
              <p><code>Age</code> or <code>Composite</code>
              </p>
              <p style="margin-bottom:0;">Use this option for small group rating.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e158 ">
              <p style="margin-bottom:0;">
                <code>searchText</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e164 ">
              <p>PartOfAProductName</p>
              <p style="margin-bottom:0;">If this option is used, the service gets only products with names that contain the value you provided.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e158 ">
              <p style="margin-bottom:0;">
                <code>sortBy</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e164 ">
              <p>productField1, productField2.</p>
              <p>Sorts the products the service gets in the order you specify.</p>
              <p>You can use <code>DESC</code> with this option to sort products in descending order. You can specify the first item to descend from. If you don't specify a place to start, <code>DESC</code> defaults to alphabetical order.</p>
              <p style="margin-bottom:0;">If you don't specify a value for this option, the service sorts products returned by name in ascending alphabetical order.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Filter Options">
        <caption>Filter Options</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d190119e379">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d190119e385">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e379 ">
              <p style="margin-bottom:0;">
                <code>attributeFilters</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e385 ">
              <p>A map of <code>attributeCode</code> and values</p>
              <p style="margin-bottom:0;">Returns only products that satisfy the attribute values provided in the filter.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e379 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e385 ">
              <p><code>“YYYY-MM-DD HH:MM:SS”</code> or <code>%OmniScriptDataElement%</code>
              </p>
              <p>Defaults to today's date.</p>
              <p>Service pulls products with an <code>effectiveDate</code> between <code>EffectiveDate__c</code> and <code>EndDate__c</code> and <code>IsActive</code>.</p>
              <p style="margin-bottom:0;">The service also uses the <code>effectiveDate</code> to select the correct version of the calculation procedure used to rate the product.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e379 ">
              <p style="margin-bottom:0;">
                <code>filters</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e385 ">
              <p>
                <code>Product2FieldName:Value</code>
              </p>
              <p>
                <code>Product2FieldName:%ElementName%</code>
              </p>
              <p>Use the API name with a colon followed by either a value or a variable. For example, in an OmniScript, a variable can be a name of an element, such as an input picklist.</p>
              <p>Separate multiple filter parameters with commas:</p>
              <p>
                <code>ProductCode:Value,ProductCode:%ElementName%</code>
              </p>
              <p style="margin-bottom:0;">Filters can include any field on the <code>Product2</code> object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e379 ">
              <p style="margin-bottom:0;">
                <code>includeFilterAttrValues</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e385 ">
              <p><code>true&nbsp;</code>or <code>false</code></p>
              <p>Defaults to <code>false</code>.</p>
              <p>In the output JSON, along with the array of products, this adds the <code>filterAttrValues</code> object. This object contains the root product attributes marked filterable, with the possible list of values. This list is used by some UI templates to filter large sets of products. </p>
              <p style="margin-bottom:0;">Child product attributes aren’t included.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e379 ">
              <p style="margin-bottom:0;">
                <code>whereClause</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e385 ">
              <p>Enter any valid Salesforce SOQL statement as the value for this option.</p>
              <p>Use this when you need this service to look at multi-picklist fields when searching for products.</p>
              <p>For example, the statement <code>vlocity_ins_marketsegment_c includes ('Small Group') </code>picks up products that have Market Segments 'Small Group' and either more or no more market segments in the multi-select picklist.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png" alt="Important"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span>
                    <p>Remove any reference to the fields in the <code>whereClause</code> from your filter key.</p>
                    <p>For example, if you have <code>vlocity_ins_marketsegment_c:Small Group</code> in the filter and a <code>whereClause</code> containing a reference to the same field, they’ll collide and conflict, producing unpredictable results.</p>
                  </div>
                </div>
              </div>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Optimization Options">
        <caption>Optimization Options</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d190119e612">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d190119e618">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e612 ">
              <p style="margin-bottom:0;">
                <code>includeOptionalCovSelectFlag</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e618 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p>Defaults to <code>false</code>.</p>
              <p>Set this option to <code>true</code> to have the service evaluate optional coverage rules before passing rating inputs to calculation procedures.</p>
              <p style="margin-bottom:0;">If products don't use optional coverages, use the default setting of <code>false</code>. Getting and adding optional coverage data to rating input requires extra processing and can slow down this service.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e612 ">
              <p style="margin-bottom:0;">
                <code>includeRawCalculationResult</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e618 ">
              <p><code>true </code>or <code>false</code></p>
              <p>Defaults to <code>false</code>.</p>
              <p style="margin-bottom:0;">Includes the entire results of calculation procedure in the <code>RawPriceData</code> key.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e612 ">
              <p style="margin-bottom:0;">
                <code>isBatchMode</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e618 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p>When set to <code>true</code>, the service returns a simplified product JSON that doesn’t include attribute categories, but does include attribute-selected values and rules.</p>
              <p>When set to <code>false</code>, the service returns the full product JSON.</p>
              <p style="margin-bottom:0;">This option is useful when there's no UI consuming the results of the service. For example, if you're running an integration procedure in batch mode that contains this service.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e612 ">
              <p style="margin-bottom:0;">
                <code>mergeList</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e618 ">
              <p><code>true </code>or <code>false</code></p>
              <p>Defaults to <code>false</code>.</p>
              <p>Optimizes rating calls by grouping rating procedure calls by products using the same rating procedure. It makes one rating call with an array of input objects.</p>
              <p style="margin-bottom:0;">This is useful when pulling a large list of products. Multiple rating calls can hit SQL limits. The rating procedure architecture is optimized to handle an array of input objects and minimize the number of SQL queries needed.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e612 ">
              <p style="margin-bottom:0;">
                <code>omitChildren</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e618 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p style="margin-bottom:0;">Set this option to true only if you also set <code>omitRating</code> to <code>true</code>. This returns products without pricing.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e612 ">
              <p style="margin-bottom:0;">
                <code>omitRating</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e618 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p style="margin-bottom:0;">If true, the service returns products without pricing.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e612 ">
              <p style="margin-bottom:0;">
                <code>productClasses</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e618 ">
              <p>
                <samp class="parmname">“ProductClassName1,ProductClassName2”</samp>
              </p>
              <p style="margin-bottom:0;">Comma-separated list of product class names. Limits the list of products to these product classes.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e612 ">
              <p style="margin-bottom:0;">
                <code>rootPricingOnly</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e618 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p>Defaults to <code>false</code>.</p>
              <p>This option improves performance by reducing heap sizes.</p>
              <p style="margin-bottom:0;">If the rating procedure you're using is defined at the root product level only, you can set this option to <code>true</code> to improve performance.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Rules Options">
        <caption>Rules Options</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d190119e914">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d190119e920">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e914 ">
              <p style="margin-bottom:0;">
                <code>evalOptionalCoverageRelationship</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e920 ">
              <p style="margin-bottom:0;"><code>true</code> or <code>false</code>If set to <code>true</code>, the service runs optional coverage relationship rules.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e914 ">
              <p style="margin-bottom:0;">
                <code>omitEligibility</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e920 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p>Defaults to <code>false</code>.</p>
              <p>When set to <code>true</code>, the service doesn’t query for eligible products.</p>
              <p style="margin-bottom:0;">Instead, you must provide a list product Id under the key <code>products</code> in the input map or option map. Both a list of product Ids or a string of comma-separated product Ids are acceptable values for <code>products</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e914 ">
              <p style="margin-bottom:0;">
                <code>ruleAttributeSetValues</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e920 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p>When set to <code>false</code>, the service doesn’t run attribute set value rules.</p>
              <p style="margin-bottom:0;">When set to <code>true</code>, the service runs the attribute set value rules.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e914 ">
              <p style="margin-bottom:0;">
                <code>validateCoverageSelection</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e920 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p style="margin-bottom:0;">Set to <code>true</code> if you have validation rules that you need the service to run.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Add-On Function Options">
        <caption>Add-On Function Options</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d190119e1083">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d190119e1089">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1083 ">
              <p style="margin-bottom:0;">
                <code>calculateTaxesAndFees</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1089 ">
              <p>Optional</p>
              <p><code>true</code> or <code>false</code>
              </p>
              <p style="margin-bottom:0;">When set to <code>true</code>, calculates taxes and fees on the target product.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1083 ">
              <p style="margin-bottom:0;" id="insurance_insproductservice__getratedproducts__uuid-b42a455d-3819-4a5a-4131-cf2ac0f0824d_para-idm1883288531762220"><a name="insurance_insproductservice__getratedproducts__uuid-b42a455d-3819-4a5a-4131-cf2ac0f0824d_para-idm1883288531762220"><!-- --></a>
                <code>includeFullProductJson</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1089 ">
              <p id="insurance_insproductservice__getratedproducts__uuid-b42a455d-3819-4a5a-4131-cf2ac0f0824d_para-idm1883288531811520"><a name="insurance_insproductservice__getratedproducts__uuid-b42a455d-3819-4a5a-4131-cf2ac0f0824d_para-idm1883288531811520"><!-- --></a><code>true</code> or <code>false</code>
              </p>
              <p id="insurance_insproductservice__getratedproducts__uuid-b42a455d-3819-4a5a-4131-cf2ac0f0824d_para-idm1883288531839796"><a name="insurance_insproductservice__getratedproducts__uuid-b42a455d-3819-4a5a-4131-cf2ac0f0824d_para-idm1883288531839796"><!-- --></a>This option controls the presence of additional grandchild nodes in response to the API based on the input JSON. When set to true, there are two changes in the output JSON:</p><a name="insurance_insproductservice__getratedproducts__uuid-b42a455d-3819-4a5a-4131-cf2ac0f0824d_itemizedlist-idm1883288531986024"><!-- --></a>
              <ul id="insurance_insproductservice__getratedproducts__uuid-b42a455d-3819-4a5a-4131-cf2ac0f0824d_itemizedlist-idm1883288531986024">
                <li>
                  <p>If the grandchild's type is <strong class="uicontrol">Insured Party</strong>, then the parent JSON node contains two extra child nodes; primary party and other parties. These two new nodes populate based on if the <code>isPrimary </code>flag is set for the grandchild node.</p>
                </li>

                <li>
                  <p>If the grandchild's type is <strong class="uicontrol">Insured Item</strong>, then these two nodes (primary party and other parties) are not present in the response API. The grandchildren contained in the input JSON are linked to the correct parent node in the output JSON of the API.</p>
                </li>

              </ul>
              <p style="margin-bottom:0;" id="insurance_insproductservice__getratedproducts__uuid-b42a455d-3819-4a5a-4131-cf2ac0f0824d_para-idm1883288532018530"><a name="insurance_insproductservice__getratedproducts__uuid-b42a455d-3819-4a5a-4131-cf2ac0f0824d_para-idm1883288532018530"><!-- --></a>For backward compatibility, the default is <code>false</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1083 ">
              <p style="margin-bottom:0;">
                <code>jurisdictionIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1089 ">
              <p>Type: Stringifed list of ids</p>
              <p>Used in conjunction with <code>calculateTaxesAndFees</code> option.</p>
              <p style="margin-bottom:0;">Calculates only those taxes and fees associated with the provided jurisdictions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1083 ">
              <p style="margin-bottom:0;">
                <code>taxAndFeeEffectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1089 ">
              <p>The effective date this service uses to calculate taxes and fees. This option is separate from the&nbsp;<code>effectiveDate</code>&nbsp;option used to Price the product.</p>
              <p>If a value is provided, the service uses that value.</p>
              <p style="margin-bottom:0;">If a value isn’t provided and the product JSON isn’t a policy, the service defaults to today’s date.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1083 ">
              <code>withTaxFeeRounding</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1089 ">
              <p>Optional</p>
              <p>If true, the calculated tax and fee amounts are rounded to two decimal places by using the half even rounding method. <code>withTaxFeeRounding</code> is effective only when the <code>calculateTaxesAndFees</code> option is also true.
                If false, rounding is disabled.</p>
              <p style="margin-bottom:0;">Default value is false.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="UI Options">
        <caption>UI Options</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d190119e1281">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d190119e1287">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1281 ">
              <p style="margin-bottom:0;">
                <code>lastRecordId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1287 ">
              <p>Specifies the last product Id that the service pulled into the UI.</p>
              <p style="margin-bottom:0;">Use this option with the <code>pageSize</code> option.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1281 ">
              <p style="margin-bottom:0;">
                <code>pageSize</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1287 ">
              <p style="margin-bottom:0;">Determine how many products the service returns to the UI in one call.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

`InsProductService: getRatedProducts` looks for a `userInputs` key in the input JSON. Use the appropriate `userInputs` format depending on the product definition and the rating configuration. The service accepts only one type of userInputs format at a time.

- [One Rating Procedure per Product for getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_one_rating_procedure_per_product.htm&release=264.0.0&type=5 "Format InsProductService:getRatedProducts userInputs for products that use a single rating procedure per root product.")
    
    Format `userInputs` for products that use a single rating procedure per root product.
- [Multiple Rating Procedures per Product or Multiple Specs at Any Level for getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_multiple_rating_procedures_per_product_or_multiple_specs_at_any_level.htm&release=264.0.0&type=5 "Format InsProductService:getRatedProducts userInputs for products that use multiple rating procedures in the product hierarchy or multiple child specs in any level of the hierarchy.")
    
    Format `userInputs` for products that use multiple rating procedures in the product hierarchy or multiple child specs in any level of the hierarchy.

## Output JSON

The service returns an array of one or more product objects. See the Product JSON Structure Model for more information about this object.

Any mapped `userInputs` from the input JSON get added to the product object as the `userValues` key of the single instance of the attribute it was mapped to.

For each product, the output JSON from the rating procedure calculation gets added to the product with the `CalculatedPriceData` key. If the pricing formula is set on the product, the value of `Price` will be set to its calculated value. If the total insured formula is set on the product, the value of `TotalInsured` is set to its calculated value.

In this example, the pricing formula is set on the product, but the total insured formula isn’t. The `CalculatedPriceData` is added to the results from the rating procedure, then the price is calculated based on the formula. The total insured formula doesn’t appear in the data, nor does `TotalInsured`.

`{   "totalSize": 2,   "records": [{       "displaySequence": -1,       "CalculatedPriceData": {         "ID": "1",         "basePremium": 719,         "premGenlLiab": "356"       },       "Id": "01t6A000000FshIQAS",       "Name": "Economy Business",       "Family": "Commercial Lines",       "ProductCode": "bop-ECON",       "LineOfBusiness__c": "Property & Casualty",       "Type__c": "BusinessOwners",       "IsRecommended__c": false,       "RecordTypeName__c": "Product",       "IsConfigurable__c": true,       "PricingFormula__c": "basePremium + premGenlLiab",       "Term__c": "Annual",       "productId": "01t6A000000FshIQAS",       "Price": 1075,       "childProducts": {         ...       },       "attributeCategories": {         ...       }     },     {       ...     }   }`

filterAttrValues Key

The `includeFilterAttrValues` option puts the product array in a `ratedProducts` node and adds a `filterAttrValues` result alongside.

`{   "result": {     "filterAttrValues": {       "covType": {         "listOfValues": [           "Superior",           "Economy"         ],         "valueDataType": "Text",         "attributeName": "Type",         "categoryName": "Policy Terms"       },       "covDeductible": {         "listOfValues": [           "1000",           "250"         ],         "valueDataType": "Currency",         "attributeName": "Deductible",         "categoryName": "Policy Terms"       }     },     "ratedProducts": {       "totalSize": 2,       "records": [{           "displaySequence": -1,           "CalculatedPriceData": {             "ID": "1",             "basePremium": 719,             "premGenlLiab": "356"           },           "Id": "01t6A000000FshIQAS",           "Name": "Economy Business",           "Family": "Commercial Lines",           "ProductCode": "bop-ECON",           ...,           "Price": 1075,           "childProducts": {             ...           },           "attributeCategories": {             ...           }         },         {           ...         }       }     }   }`

Each filterable attribute is added to the object with the key set to the attribute code. The value of each filter attribute is an object that contains the following:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d190119e1481">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d190119e1487">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1481 ">
              <p style="margin-bottom:0;">
                <code>attributeName</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1487 ">
              <p style="margin-bottom:0;">The name of the attribute.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1481 ">
              <p style="margin-bottom:0;">
                <code>categoryName</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1487 ">
              <p style="margin-bottom:0;">The name of the category.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1481 ">
              <p style="margin-bottom:0;">
                <code>listOfValues</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1487 ">
              <p style="margin-bottom:0;">The list of possible values from the product in the array.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1481 ">
              <p style="margin-bottom:0;">
                <code>valueDataType</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d190119e1487 ">
              <p style="margin-bottom:0;">The data type of the attribute, such as Text or Currency.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Taxes and Fees

If taxes and fees use the service, calculated taxes and fees appear on a JSON record in three distinct ways:

1. If the record has calculated taxes and fees, they’re stored as a list on the `taxesAndFees` field.
    
    ```
    {
      "taxesAndFees": [{
        "Id": 1,
        "calculatedAmount": 10,
        "Type__c": "Tax"
      }, {
        "Id": 2,
        "calculatedAmount": 15,
        "Type__c": "Fee"
      }]
    }
    ```
2. If the record has calculated taxes on itself or its children, the sum of the calculated taxes on itself and its children are stored on the `taxAmount` field.
    
    ```
    {  "taxAmount”: 25 // 10 from self, 15 from children}
    ```
3. If the record has calculated fees on itself or its children, the sum of the calculated fees on itself and its children are stored on the `feeAmount` field.
    
    ```
    {  "feeAmount”: 30 // 15 from self, 15 from children}
    ```

A sample JSON output, with taxes and fees on the child records as well as the root, will look something like this:

```
{
  "Id": 1,
  "productName": "Product",
  "taxesAndFees": [{
    "Id": 1,
    "calculatedAmount": 10,
    "Type__c": "Tax"
  }, {
    "Id": 2,
    "calculatedAmount": 15,
    "Type__c": "Fee"
  }],
  "taxAmount": 25
  "feeAmount": 30
  "childProducts": {
    "records": [{
      "Id": 2,
      "productName": "Insured Item",
      "taxesAndFees": [{
        "Id": 3,
        "calculatedAmount": 15,
        "Type__c": "Tax"
      }],
      "taxAmount": 15
    }, {
      "Id": 3,
      "productName": "Coverage",
      "taxesAndFees": [{
        "Id": 4,
        "calculatedAmount": 15,
        "Type__c": "Fee"
      }],
      "feeAmount": 15
    }]
  }
}
```

## Star Rating

You can use the `attributeFilters` input to filter products based on ratings, created as attributes by a product modeler.

- **[One Rating Procedure per Product for getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_one_rating_procedure_per_product.htm&release=264.0.0&type=5)**  
    Format `InsProductService:getRatedProducts userInputs` for products that use a single rating procedure per root product.
- **[Multiple Rating Procedures per Product or Multiple Specs at Any Level for getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_multiple_rating_procedures_per_product_or_multiple_specs_at_any_level.htm&release=264.0.0&type=5)**  
    Format `InsProductService:getRatedProducts userInputs` for products that use multiple rating procedures in the product hierarchy or multiple child specs in any level of the hierarchy.