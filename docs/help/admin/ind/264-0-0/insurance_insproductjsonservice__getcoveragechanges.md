---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 368d3f7256f432f51e88a0bf385ba672aa2638414629a039b7c5e3c1fb7e1d30
title: InsProductJSONService:getCoverageChanges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insproductjsonservice__getcoveragechanges.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insproductjsonservice__getcoveragechanges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c905837bf3d69969195129deb333bd76510f9fc2104872939189499f5551cda
description: Use this service for renewals, to get the coverage changes between two product JSONs. You can use the resulting difference map for display in the UI, or in a generated document.
products:
  - Insurance
release: "264"
---
# InsProductJSONService:getCoverageChanges

Use this service for renewals, to get the coverage changes between two product JSONs. You can use the resulting difference map for display in the UI, or in a generated document.

Class: `InsProductJSONService`

Method: `getCoverageChanges`

The service returns changed coverages as well as added and removed coverages, and highlights changes in attributes.

## How It Works

1. Uses the value of `inputKey1` to find one product JSON that contains coverages for comparison.
2. Uses the value of `inputKey2` to find another product JSON that contains the coverages for comparison.
3. Returns a change map that highlights selected optional coverages, unselected optional coverages, and changes in attribute `userValues`.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d410872e99">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d410872e105">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d410872e99 ">
              <p style="margin-bottom:0;">
                <code>inputKey1</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d410872e105 ">
              <p>Identifies the first product JSON for
                comparison.</p>
              <p style="margin-bottom:0;">Default = <code>inputKey1</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d410872e99 ">
              <p style="margin-bottom:0;">
                <code>inputKey2</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d410872e105 ">
              <p>Identifies the second product JSON for
                comparison.</p>
              <p style="margin-bottom:0;">Default = <code>inputKey2</code>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service takes two typical product JSONs.

To learn how product JSONs are structured, see [Product JSON Structure Model](https://help.salesforce.com/s/articleView?id=ind.insurance_product_json_structure_model_609451.htm&release=264.0.0&type=5 "The product JSON object provides a portable product data object for runtime use between services and templates.").

## Output JSON

The service returns a difference map that includes coverages added and removed from the policy and coverages with different attribute values.

If the policy includes grandchild-level coverage differences, these appear in the difference map under the `productCode` or `instanceKey`.

These are the different keys in the difference map:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d410872e219">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d410872e225">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d410872e219 ">
              <p style="margin-bottom:0;">
                <code>addedCoverages</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d410872e225 ">
              <p style="margin-bottom:0;">List of coverages in the first product JSON but not in the second
                product JSON.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d410872e219 ">
              <p style="margin-bottom:0;">
                <code>removedCoverages</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d410872e225 ">
              <p style="margin-bottom:0;">List of coverages not in the first product JSON but in the second
                product JSON.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d410872e219 ">
              <p style="margin-bottom:0;">
                <code>selectedCoverages</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d410872e225 ">
              <p style="margin-bottom:0;">List of selected coverages in the first product JSON but not
                selected in the second product JSON.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d410872e219 ">
              <p style="margin-bottom:0;">
                <code>unselectedCoverages</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d410872e225 ">
              <p style="margin-bottom:0;">List of selected coverages not in the first product JSON but
                selected in the second product JSON.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d410872e219 ">
              <p style="margin-bottom:0;">
                <code>changedCoverages</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d410872e225 ">
              <p style="margin-bottom:0;">List of coverages in the first product JSON with different attribute
                userValues in the second product JSON.</p>
            </td>

          </tr>
        </tbody>
      </table>

```
{
	"result": {
		"root": {
			"addedCoverages": [{
				"displaySequence": 8,
				"Id": "01t1J00000AvEx5QAF",
				"Name": "BoCovNoAttr1",
				"ProductCode": "BCNA1",
				"IsRecommended__c": false,
				"RecordTypeName__c": "CoverageSpec",
				"IsConfigurable__c": false,
				"productId": "01t1J00000AvEx5QAF",
				"pciId": "a1x1J0000043KKDQA2",
				"isOptional": false,
				"isSelected": true,
				"attributeCategories": {
					"totalSize": 0
				}
			}],
			"unselectedCoverages": [{
				"attributeCategories": {
					...
				}
				"isSelected": true,
				"isOptional": false,
				"ImageId": "/sfc/servlet.shepherd/version/renditionDownload?rendition=ORIGINAL_Png&versionId=0681J000002tD9wQAE",
				"pciId": "a1x1J000002FPmwQAG",
				"productId": "01t1J000009rd2ZQAQ",
				"IsConfigurable__c": true,
				"RecordTypeName__c": "CoverageSpec",
				"PricingSource__c": "premiumCamera__premiumCamera",
				"IsRecommended__c": false,
				"LineOfBusiness__c": "Property & Casualty",
				"ProductCode": "C",
				"Family": "Personal Lines",
				"Name": "Camera",
				"Id": "01t1J000009rd2ZQAQ",
				"displaySequence": 7
			}],
			"selectedCoverages": [{
				"displaySequence": 2,
				"Id": "01t1J000009rd2VQAQ",
				"Name": "Jewelry",
				"Family": "Personal Lines",
				"ProductCode": "J",
				"IsRecommended__c": false,
				"PricingSource__c": "premiumJewelry__premiumJewelry",
				"RecordTypeName__c": "CoverageSpec",
				"IsConfigurable__c": true,
				"productId": "01t1J000009rd2VQAQ",
				"pciId": "a1x1J000002bVjvQAE",
				"ImageId": "/servlet/servlet.FileDownload?file=00P1J00000YMFBZUA5",
				"eligibilityCriteria": "X.limitCovX > 3000",
				"isOptional": true,
				"isSelected": true,
				"attributeCategories": {
					...
				}
			}],
			"changedCoverages": [{
						"changedAttributes": {
							"limitCoverageC": {
								"newValue": "200000",
								"oldValue": "100000"
							}
						}
```