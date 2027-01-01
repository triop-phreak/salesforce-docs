---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73eac32b81f0073f6392aef0f6892a673ffe435fa80f37f0284ef12c2346fd9e
title: InsProductJSONService:getAttributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insproductjsonservice__getattributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insproductjsonservice__getattributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6efa7b9bf1758d830c262fc90e93680a54937458bdcdd5ca965c45296ab90311
description: Use this service to get the attributes nodes of the ProductJSON.
products:
  - Insurance
release: "264"
---
# InsProductJSONService:getAttributes

Use this service to get the attributes nodes of the ProductJSON.

Class: `InsProductJSONService`

Method: `getAttributes`

## How It Works

1. The service uses the `inputKey` to identify a standard product JSON with one root product as the input JSON.
2. Filters the attributes based on these remote options:
    - `instanceKey`
    - `productCode`
    - `attributeCode`
3. Returns an attribute node that's filtered according to the settings in step 2:
    - If `flatten = true`, the service returns a map of attributes in the form (`attributeCode, attributeDetails`).
    - If `flatten = false`, the service returns a list of attributes in the form (`attributeDetails`).
    - If `flatten = true` and `valueOnly = true`, the service returns attributes in the form (`attributeCode, userValues`).

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242357e118">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242357e124">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d242357e118 ">
              <p style="margin-bottom:0;">
                <code>inputKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d242357e124 ">
              <p>The key the service uses to get the <code>productJSONResult</code>
                from the input JSON.</p>
              <p style="margin-bottom:0;">The default value is
                <code>inputKey</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d242357e118 ">
              <p style="margin-bottom:0;">
                <code>productCode</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d242357e124 ">
              <p>The root product code or any child spec product
                code.</p>
              <p style="margin-bottom:0;">The service extracts attributes directly associated with
                the <code>productCode</code> value set.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d242357e118 ">
              <p style="margin-bottom:0;">
                <code>attributeCode</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d242357e124 ">
              <p style="margin-bottom:0;">Returns the attribute that matches the <code>attributeCode</code>
                value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d242357e118 ">
              <p style="margin-bottom:0;">
                <code>instanceKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d242357e124 ">
              <p style="margin-bottom:0;">Extracts attributes directly associated with the product that has
                this <code>instanceKey</code>, and attributes of child products under the
                product specified by this <code>instanceKey</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d242357e118 ">
              <p style="margin-bottom:0;">
                <code>flatten</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d242357e124 ">
              <p style="margin-bottom:0;">Returns attributes as a map in the form of (<code>attributeCode,
                            attributeDetails</code>).</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d242357e118 ">
              <p style="margin-bottom:0;">
                <code>valueOnly</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d242357e124 ">
              <p style="margin-bottom:0;">When used with <code>flatten = true</code>, returns attributes in
                the form (<code>attributeCode, userValues</code>).</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service takes a typical product JSON it identifies using the `instanceKey`, with one root product as its input.

To learn how product JSONs are structured, see [Product JSON Structure Model](https://help.salesforce.com/s/articleView?id=ind.insurance_product_json_structure_model_609451.htm&release=264.0.0&type=5 "The product JSON object provides a portable product data object for runtime use between services and templates.").

## Output JSON

The output JSON returns an attribute node of the product JSON found using the `inputKey = configureProduct` option, looking for attributes with `instanceKey = Jack Kirkland` and `attributeCode = lifeCoverageAmt`. Because both `flatten = true` and `valueOnly = true`, the service returns the attributes in `attributeCode:userValues` format.

```
{
	"Jack Kirkland": {
		"InsLife": {
			"lifeCoveageAmt": "500000"
		}
	},
	"error": "OK"
}
```

The next example uses the same `inputKey` as the previous example. But it has no filters set, so the service returns all attributes under each `productCode` and `instanceKey`.

```
{
	"CFACTCLONED": {
		"termLimit": 123
	},
	"Maria Kirkland": {
		"ABR": {
			"Limit-Agg": null,
			"Limit-PerOcc": "50",
			"ATTRIBUTE-074": 1200000
		},
		"ADDCOV": {
			"covBenefit": "2"
		},
		"WOP": {
			"claimWait": "90"
		},
		"InsLife": {
			"lifeCoveageAmt": "500000",
			"persSalutation": null,
			"persPhone": null,
			"persEmail": null,
			"persCountry": null,
			"persCity": null,
			"persState": null,
			"persPostalCode": null,
			"persStreet": null,
			"persAddress": null,
			"persGender": "Female",
			"persIncome": null,
			"persBMI": null,
			"persHeight": null,
			"persLastName": null,
			"persMiddleName": null,
			"persFirstName": null,
			"persWeight": null,
			"persSmoke": "N",
			"persName": null,
			"persBirthdate": "1970-09-09"
		}
	},
	"Jack Kirkland": {
		"ABR": {
			"Limit-Agg": null,
			"Limit-PerOcc": "50",
			"ATTRIBUTE-074": 1200000
		},
		"ADDCOV": {
			"covBenefit": "2"
		},
		"WOP": {
			"claimWait": "90"
		},
		"InsLife": {
			"lifeCoveageAmt": "500000",
			"persSalutation": null,
			"persPhone": null,
			"persEmail": null,
			"persCountry": null,
			"persCity": null,
			"persState": null,
			"persPostalCode": null,
			"persStreet": null,
			"persAddress": null,
			"persGender": "Male",
			"persIncome": null,
			"persBMI": null,
			"persHeight": null,
			"persLastName": null,
			"persMiddleName": null,
			"persFirstName": null,
			"persWeight": null,
			"persSmoke": "N",
			"persName": null,
			"persBirthdate": "1965-09-09"
		}
	},
	"WL-Base": {
		"covType": "10",
		"ProductCode": "WL",
		"termPayment": "check",
		"PART": "Participating",
		"termDivMeth": "reinvest",
		"payFrequency": "month",
		"featCashDividends": true,
		"featLevelPremium": true,
		"featGuaranteedBenefit": true,
		"featPolicyLoan": true,
		"featAccumCVLI": true
	},
	"error": "OK"
}
```