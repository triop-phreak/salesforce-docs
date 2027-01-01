---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8d1a3e53112753639a8dcbc720954dd03cbfaa759749fd3e2f4bdab62479b65
title: InsProductService:repriceProduct
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insproductservice__repriceproduct.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__repriceproduct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd78bda941a25e6c0e907d1d8a63ef2a36f6d150243f26a6907b7fc8aa3f8c2c
description: Use this service to price one product using the rating procedure attached to that product. This service is usually called when a user selects a product and customizes its coverage.
products:
  - Insurance
release: "264"
---
# InsProductService:repriceProduct

Use this service to price one product using the rating procedure attached to that product. This service is usually called when a user selects a product and customizes its coverage.

Class: `InsProductService`

Method: `repriceProduct`

The service takes one product object in its input JSON and returns the product with total pricing and total insured sum. It also returns the complete result JSON from the rating procedure.

This service works for one or more insured parties (people covered by the policy product) and one or more insured items (multiple cars on an auto policy, for example).

This service doesn't run Eligibility, Required, and Default optional coverage rules when modifying a quote.

## How It Works

1. The service searches the input JSON for the selected product key, then retrieves its value. This object contains one product object.
2. Using the product data to search Salesforce, the service finds the product and retrieves the rating procedure.
3. The service rates the product with the product JSON structure.
4. The service returns the product objects with total price and total insured sum. The output JSON includes the parsed result JSON from the rating procedure as the value of `CalculatedPriceData`. The service also sets price and `totalSumInsured` if the formulas are set on the product.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d374331e110">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d374331e116">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e110 ">
              <p style="margin-bottom:0;">
                <code>aggByKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e116 ">
              <p>
                <code>PRODUCT.instanceKey</code>
              </p>
              <p>When <code>aggByKey</code> is set, its value is included in the <code>aggregationResult</code> of the calculation procedure, if <code>aggregationResult</code> is not empty. (The <code>aggregationResult</code> is usually populated when a calculation procedure has aggregation steps configured).</p>
              <p style="margin-bottom:0;">For example, an auto insurance quote or policy has multiple drivers attached to each insured auto. The insured auto has a separate <code>instanceKey</code> for each <samp class="parmname">auto+driver</samp> instance. The <code>aggByKey</code> takes the all the <code>instanceKeys</code> for the vehicles and creates an array of coverage premiums per <code>instanceKey</code>, and passes them to the calculation procedure so that premiums can be calculated correctly.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e110 ">
              <p style="margin-bottom:0;">
                <code>alwaysCreateInstance</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e116 ">
              <p>Set this option to <code>true</code> for products with multiple child specs in a given level of the hierarchy, no grandchild specs, and only one rating procedure at the root level.</p>
              <p>Omit this option for products that don't meet all these criteria.</p>
              <p style="margin-bottom:0;">To format <code>userInputs</code> for this type of product, see <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_repriceproduct_one_rating_procedure_per_product.htm&amp;release=264.0.0&amp;type=5" title="Format InsProductService:repriceProduct userInputs for products that use a single rating procedure per root product.">One Rating Procedure per Product for repriceProduct</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e110 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e116 ">
              <p>
                <code>“YYYY-MM-DD HH:MM:SS”</code>
              </p>
              <p>or</p>
              <p>
                <samp class="parmname">%OmniScriptDataElement%</samp>
              </p>
              <p style="margin-bottom:0;">Defaults to today's date.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e110 ">
              <p style="margin-bottom:0;">
                <code>evalOptionalCoverageRelationship</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e116 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p style="margin-bottom:0;">If this option = <code>true</code>, the service calls <code>updateOptionalCovIsSelectedField </code>first, then calls <code>repriceProduct</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e110 ">
              <p style="margin-bottom:0;">
                <code>getDataDRBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e116 ">
              <p>The name of the Omnistudio Data Mapper this service uses to retrieve policy (asset) information.</p>
              <p style="margin-bottom:0;">If you're using Salesforce FSC, you must specify either this option or <code>getDataCustomClassName</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e110 ">
              <p style="margin-bottom:0;">
                <code>getDataCustomClassName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e116 ">
              <p>The name of the custom class this service uses to retrieve policy (asset) information.</p>
              <p style="margin-bottom:0;">If you're using Salesforce FSC, you must specify either this option or <code>getDataDRBundleName</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e110 ">
              <p style="margin-bottom:0;">
                <code>includeInputKeys</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e116 ">
              <p>A string of comma-separated key/value pairs that the service passes into and out of the calculation procedure.</p>
              <p>These key/value pairs are included in the output product object within the <code>CalculatedPriceData</code> object. They're there to help you parse the calculation results.</p>
              <p style="margin-bottom:0;">Only input keys used by the calculation procedure have a value in the results.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e110 ">
              <p style="margin-bottom:0;">
                <code>includeRawCalculationResult</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e116 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p>Defaults to <code>false</code>.</p>
              <p style="margin-bottom:0;">Includes the entire results of calculation procedure in the <code>RawPriceData</code> key.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e110 ">
              <p style="margin-bottom:0;">
                <code>validateCoverageSelection</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e116 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p style="margin-bottom:0;">Set to <code>true</code> if you plan to use optional coverage validation rules. When this option is set to <code>true</code>, the service calls <code>InsuranceSelectValidationService</code> before calling reprice.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e110 ">
              <p style="margin-bottom:0;">
                <code>calculateTaxesAndFees</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e116 ">
              <p>Optional</p>
              <p><code>true</code> or <code>false</code>
              </p>
              <p>Set to <code>true</code> to calculate taxes and fees on the target product.</p>
              <p style="margin-bottom:0;" id="insurance_insproductservice__repriceproduct__uuid-de167190-c381-c283-1876-6d4d5bfe95a3_para-idm73151349202430"><a name="insurance_insproductservice__repriceproduct__uuid-de167190-c381-c283-1876-6d4d5bfe95a3_para-idm73151349202430"><!-- --></a>If you use Salesforce FSC and you set this option to <code>true</code>, you must also specify <code>getDataDRBundleName</code> or <code>getDataCustomClassName</code> option.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e110 ">
              <p style="margin-bottom:0;">
                <code>jurisdictionIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e116 ">
              <p>Stringifed list of ids</p>
              <p>Used in conjunction with <code>calculateTaxesAndFees</code> option.</p>
              <p style="margin-bottom:0;">Calculates only the taxes and fees associated with the provided jurisdictions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e110 ">
              <code>taxAndFeeEffectiveDate</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e116 ">
              <p>The effective date this service uses to calculate taxes and fees. This option is separate from the&nbsp;<code>effectiveDate</code>&nbsp;option used to Price the product.</p>
              <p>If a value is provided, the service uses that value.</p>
              <p>If a value is not provided and the product JSON is not a policy, the service defaults to today’s date.</p>
              <p style="margin-bottom:0;">If value is not provided and the product JSON is a policy, the service uses the original policy version’s effective date.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e110 ">
              <code>withTaxFeeRounding</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d374331e116 ">
              <p>Optional</p>
              <p>If true, the calculated tax and fee amounts are rounded to two decimal places by using the half even rounding method. <code>withTaxFeeRounding</code> is effective only when the <code>calculateTaxesAndFees</code> option is also true. If false, rounding is disabled.</p>
              <p style="margin-bottom:0;">Default value is false.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

`InsProductService: repriceProduct` looks for a product object in the `selectedProduct` key in its input JSON. This object contains the inputs needed by the rating procedure as mapped in the attributes of the product, including its associated coverage specs, insured item specs, insured party specs, and rating fact specs. This object can be created by other services like `getRatedProducts`. It includes the root product, child products, and grandchild products. The service parses the product structure and passes data into the expression set or calculation procedure. If attributes mapped for rating are not included in the object, the service uses defaults set by the product administrator.

This service also looks for a `userInputs` key in the input JSON, so it can find any rating factors that aren't included in the `selectedProduct` node. Use the appropriate `userInputs` format depending on the product definition and the rating configuration. The service accepts only one type of `userInputs` format at a time.

- [One Rating Procedure per Product for repriceProduct](https://help.salesforce.com/s/articleView?id=ind.insurance_repriceproduct_one_rating_procedure_per_product.htm&release=264.0.0&type=5 "Format InsProductService:repriceProduct userInputs for products that use a single rating procedure per root product.")
- [Multiple Rating Procedures per Product or Multiple Specs at Any Level for repriceProduct](https://help.salesforce.com/s/articleView?id=ind.insurance_repriceproduct_multi_rating_procs_per_product_or_multi_specs_at_any_level.htm&release=264.0.0&type=5 "Format InsProductService:repriceProduct userInputs for products that use multiple rating procedures in the product hierarchy or multiple child specs in any level of the hierarchy.")

## Output JSON

The service returns the same JSON structure as that in the `selectedProduct` node with updated pricing information. See [Product JSON Structure Model](https://help.salesforce.com/s/articleView?id=ind.insurance_product_json_structure_model_609451.htm&release=264.0.0&type=5 "The product JSON object provides a portable product data object for runtime use between services and templates.") for details about the contents and structure of this object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

If taxes and fees services are used, JSON output is persisted onto the JSON record, similar to the way `getRatedProducts` writes to the JSON.

For each product, the output JSON from the rating procedure calculation is added to the product with the `CaculatedPriceData` key. If the pricing formula is set on the product, the value of `price` is set to its calculated value. If the total insured formula is set on the product, the value of `TotalInsured` is set to its calculated value.

The structure under `CalculatedPriceData`, includes instance support. Price metrics are grouped under instance level.

The output JSON includes a `priceDiff` node at root level that sums up instance level prices. It also includes the `totalPremiumForTermDiff` field at the root level. This value is the difference between the original total premium for term and the sum between the total premium for term of the new policy version and the updated premium for term of the old policy version.

In this example, the pricing formula is set on the product, but the total insured formula is not. The service adds the `CalculatedPriceData` to the results from the rating procedure. The service calculates the price based on the formula. The total insured formula is not set on the product and does not appear in the data (neither does `TotalInsured`).

```
"totalSize": null,
"records": [{
    "displaySequence": -1,
    "rootProductId": "01t1I000002fuBoQAI",
    "rootProductCode": "AUTOROOT",
    "timestamp": 1533948385704,
    "hasInstanceKeys": true,
    "childProductsCount": 8,
    "instanceKeyChildren": 2,
    "pathFromChild": "[0]",
    "pathFromRoot": "[0]",
    "Price": 80,
    "productId": "01t1I000002fuBoQAI",
    "Term__c": "Semi-Annual",
    "PricingFormula__c": "SUM(AutoPremium__autoPremium + rentalTotal + medicalTotal + roadsideTotal + dedWaiverTotal + uninsuredMotoristPDTotal + uninsuredMotoristBITotal)",
    "IsConfigurable__c": true,
    "RecordTypeName__c": "Product",
    "IsRecommended__c": false,
    "ProductCode": "AUTOROOT",
    "Name": "Auto Root",
    "Id": "01t1I000002fuBoQAI",
    "RawPriceData": [{
        "calculationResults": [{
          "DRIVER.LN": null,
          "DRIVER.FN": null,
          "AUTO.instanceKey": "2015 Lexus LX250",
          "uninsuredMotoristBITotal": 100,
          "uninsuredMotoristPDTotal": 0,
          "dedWaiverTotal": 10,
          "roadsideTotal": 10,
          "medicalTotal": 10,
          "rentalTotal": 40,
          "comprehensiveTotal": 500,
          "ID": "0"
        }],
        "aggregationResults": {}
      },
      {
        "calculationResults": [{
          "DRIVER.LN": null,
          "DRIVER.FN": null,
          "AUTO.instanceKey": "2006 Honda Odyssey",
          "uninsuredMotoristBITotal": 100,
          "uninsuredMotoristPDTotal": 0,
          "dedWaiverTotal": 10,
          "roadsideTotal": 10,
          "medicalTotal": 10,
          "rentalTotal": 40,
          "comprehensiveTotal": 500,
          "ID": "1"
        }],
        "aggregationResults": {}
      }
    ],
    "CalculatedPriceData": {
      "2015 Lexus LX250": {
        "DRIVER.LN": null,
        "DRIVER.FN": null,
        "AUTO.instanceKey": "2015 Lexus LX250",
        "uninsuredMotoristBITotal": 100,
        "uninsuredMotoristPDTotal": 0,
        "dedWaiverTotal": 10,
        "roadsideTotal": 10,
        "medicalTotal": 10,
        "rentalTotal": 40,
        "comprehensiveTotal": 500,
        "ID": "0"
      },
      "2006 Honda Odyssey": {
        "DRIVER.LN": null,
        "DRIVER.FN": null,
        "AUTO.instanceKey": "2006 Honda Odyssey",
        "uninsuredMotoristBITotal": 100,
        "uninsuredMotoristPDTotal": 0,
        "dedWaiverTotal": 10,
        "roadsideTotal": 10,
        "medicalTotal": 10,
        "rentalTotal": 40,
        "comprehensiveTotal": 500,
        "ID": "1"
      }
    },
    "priceDiff": 0,
    "totalPremiumForTermDiff": 0,
    "attributeCategories": {
      "totalSize": 1,
      "records": [{
        "displaySequence": 5,
        "id": "a1V1I0000007xJSUAY",
        "Name": "Alan Health Attributes",
        "Code__c": "AHA",
        "productAttributes": {
          "totalSize": 1,
          "records": [{
            "code": "ALANDEDUCTIBLE",
            "dataType": "text",
            "inputType": "text",
            "required": false,
            "readonly": false,
            "disabled": false,
            "filterable": true,
            "attributeId": "a1W1I000000Bu1jUAC",
            "label": "Deductible",
            "displaySequence": 2,
            "hasRules": false,
            "hidden": false,
            "values": [{
              "readonly": false,
              "disabled": false
            }],
            "userValues": "test",
            "parentProductId": "01t1I000002fuBoQAI",
            "parentProductCode": "AUTOROOT",
            "pathFromChild": "attributeCategories.records[0].productAttributes.records[0]",
            "pathFromRoot": "attributeCategories.records[0].productAttributes.records[0]"
          }]
        }
      }]
    },
    "childProducts": {
      ...
    }
```

- **[One Rating Procedure per Product for repriceProduct](https://help.salesforce.com/s/articleView?id=ind.insurance_repriceproduct_one_rating_procedure_per_product.htm&release=264.0.0&type=5)**  
    Format `InsProductService:repriceProduct userInputs` for products that use a single rating procedure per root product.
- **[Multiple Rating Procedures per Product or Multiple Specs at Any Level for repriceProduct](https://help.salesforce.com/s/articleView?id=ind.insurance_repriceproduct_multi_rating_procs_per_product_or_multi_specs_at_any_level.htm&release=264.0.0&type=5)**  
    Format `InsProductService:repriceProduct userInputs` for products that use multiple rating procedures in the product hierarchy or multiple child specs in any level of the hierarchy.