---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16d9c968e51a5b6f568c55ee11a36bc5e5c8259faf206c384a455b9869a5ad0c
title: InsPolicyService:getInsuredItems
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__getinsureditems.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getinsureditems.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39f7473e279138d78640d7380fa8422ca1f15f879dbb659b9da55f551434e60b
description: Use this service to find and return insured items and insured parties from a policy (asset).
products:
  - Insurance
release: "264"
---
# InsPolicyService:getInsuredItems

Use this service to find and return insured items and insured parties from a policy (asset).

You can use this service in OmniScripts and Integration Procedures for modifying and canceling policies, to get the insured items and insured parties available in the current policy.

You can get a specific insured item, a subset of insured items, or all of them, based on your options.

Class: `InsPolicyService`

Method: `getInsuredItems`

## How It Works

1. Uses the `assetId` or `policyId` to find the policy (asset) to search.
2. Finds the insured item object and/or held product relationship object (insured parties) associated with the policy. If `productCode` and/or `instanceKey` are specified, finds only those insured items or insured parties that have the specified code or key.
3. Returns a JSON that contains the attributes of the insured items and insured parties, and their instance keys.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157604e109">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157604e115">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d157604e109 ">
              <p style="margin-bottom:0;"><code>assetId</code> or <code>policyId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157604e115 ">
              <p>Required.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>%theIdYouNeed%</code></pre>
              <p style="margin-bottom:0;">The
                Id of the asset (policy) the service will get insured items
                for.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d157604e109 ">
              <p style="margin-bottom:0;">
                <code>getDataDRBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157604e115 ">
              <p id="insurance_inspolicyservice__getinsureditems__uuid-8452d61f-71de-b762-5455-de8eb737121d_para-idm73151850205190"><a name="insurance_inspolicyservice__getinsureditems__uuid-8452d61f-71de-b762-5455-de8eb737121d_para-idm73151850205190"><!-- --></a>The name of the custom class this service uses to retrieve policy (asset)
                information.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__getinsureditems__uuid-8452d61f-71de-b762-5455-de8eb737121d_para-idm73151835095546"><a name="insurance_inspolicyservice__getinsureditems__uuid-8452d61f-71de-b762-5455-de8eb737121d_para-idm73151835095546"><!-- --></a>If you're using Salesforce FSC, you must specify either this option or
                <code>getDataCustomClassName</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d157604e109 ">
              <p style="margin-bottom:0;">
                <code>getDataCustomClass</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157604e115 ">
              <p id="insurance_inspolicyservice__getinsureditems__uuid-8452d61f-71de-b762-5455-de8eb737121d_para-idm73151850379288"><a name="insurance_inspolicyservice__getinsureditems__uuid-8452d61f-71de-b762-5455-de8eb737121d_para-idm73151850379288"><!-- --></a>The name of the custom class this service uses to retrieve policy (asset)
                information.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__getinsureditems__uuid-8452d61f-71de-b762-5455-de8eb737121d_para-idm73152009873116"><a name="insurance_inspolicyservice__getinsureditems__uuid-8452d61f-71de-b762-5455-de8eb737121d_para-idm73152009873116"><!-- --></a>If you're using Salesforce FSC, you must specify either this option or
                <code>getDataCustomClassName</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d157604e109 ">
              <p style="margin-bottom:0;">
                <code>productCode</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157604e115 ">
              <p>Optional.</p>
              <p>The service returns only the insured items or
                insured parties that match this code.</p>
              <p style="margin-bottom:0;">Use this option when you
                want to be able to specify only certain insured items or insured
                parties.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d157604e109 ">
              <p style="margin-bottom:0;">
                <code>instanceKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157604e115 ">
              <p>Optional.</p>
              <p>The service returns only the insured item or
                insured party that matches this key.</p>
              <p style="margin-bottom:0;">Use this option when you
                want to be able to specify only one item.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service doesn't take an input JSON.

## Output JSON

The service returns a JSON that contains an array of insured parties and insured items by product code.

In this example, only an `assetId` was specified, so all insured items are returned.

```
{
	"error": "OK",
	"Step1": {
		"AUTO": [{
				"VehicleType": "PASSENGER CAR",
				"isPrimary": true,
				"isParent": true,
				"autoInstanceKey": "2015 Lexus LX250",
				"est_annual_mileage": "1-10000",
				"BodyClass": "Sedan/Saloon",
				"autoYear": 2015,
				"autoModel": "LX250",
				"autoLicNum": "Lexus",
				"autoAntiTheft": false
			},
			{
				"VehicleType": "MULTIPURPOSE PASSENGER VEHICLE (MPV)",
				"isPrimary": true,
    				"isParent": true,
				"autoInstanceKey": "2006 Honda Odyssey",
				"est_annual_mileage": "1-10000",
				"BodyClass": "Minivan",
				"autoYear": 2006,
				"autoModel": "Odyssey",
				"autoLicNum": "Honda",
				"autoAntiTheft": false
			},
			{
				"VehicleType": "PASSENGER CAR",
				"isPrimary": true,
				"isParent": true,
				"autoInstanceKey": "2018 530 BMW",
				"est_annual_mileage": "1-10000",
				"BodyClass": "Sedan/Saloon",
				"autoYear": 2018,
				"autoModel": "BMW",
				"autoLicNum": "530",
				"autoAntiTheft": false
			},
			{
				"VehicleType": "PASSENGER CAR",
				"isPrimary": true,
                                "isParent": true,
				"autoInstanceKey": "2016 Camry Toyota",
				"est_annual_mileage": "1-10000",
				"BodyClass": "Sedan/Saloon",
				"autoYear": 2016,
				"autoModel": "Toyota",
				"autoLicNum": "Camry",
				"autoAntiTheft": false
			}
		],
		"DRIVER": [{
				"LN": "Smith",
				"LastName": "Smith",
				"isPrimary": false,
                                "isParent": false,
				"driverInstanceKey": "Joan Smith",
				"GENDER": "Female",
				"FN": "Joan",
				"FirstName": "Joan",
				"AGE": 20
			},
			{
				"LN": "Smith",
				"LastName": "Smith",
				"isPrimary": false,
                                "isParent": false,
				"driverInstanceKey": "John Smith",
				"GENDER": "Male",
				"FN": "John",
				"FirstName": "John",
				"AGE": 30
			},
			{
				"LN": "Henderson",
				"LastName": "Henderson",
				"isPrimary": false,
                                "isParent": false,
				"driverInstanceKey": "Robert Henderson",
				"GENDER": "Male",
				"FN": "Robert",
				"FirstName": "Robert",
				"AGE": 30
			},
			{
				"LN": "Schell",
				"LastName": "Schell",
				"isPrimary": false,
                                "isParent": false,
				"driverInstanceKey": "Kinsey Schell",
				"GENDER": "Female",
				"FN": "Kinsey",
				"FirstName": "Kinsey",
				"AGE": 20
			}
		]
	}
}
```