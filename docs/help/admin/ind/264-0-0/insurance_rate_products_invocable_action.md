---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27021ca1579ebd6599327ecee2cb325c66bad9d260edb70afab184b67b9a0a01
title: Rate Products Invocable Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_rate_products_invocable_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_rate_products_invocable_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b459fe73450d2115409397d8f6829bb635dd08884e3625cf5caa0db1bfa6ec8
description: Rates insurance products as part of the Group Benefits Rating business process.
products:
  - Insurance
release: "264"
---
# Rate Products Invocable Action

Rates insurance products as part of the Group Benefits Rating business process.

This action is available in API version 59.0 and later.

## Supported REST HTTP Methods

**URI**

`/services/data/vXX.X/actions/standard/rateProducts`

**Formats**

JSON

**HTTP Methods**

GET, POST

**Authentication**

`Authorization: Bearer token`

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d218613e93">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d218613e96">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d218613e93 ">
              <code>aggregationKey</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d218613e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>String</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">Optional. The aggregation key to use to group aggregation
                results.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d218613e93 ">
              <code>effectiveDate</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d218613e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Date</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">Optional. The date used to determine which expression set to use to rate
                products. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d218613e93 ">
              <code>inputKeysList</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d218613e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>List</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">Optional. A comma-delimited list of input keys from rating inputs to
                include in the individual rating </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d218613e93 ">
              <code>insuranceRatingRequestId</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d218613e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>ID</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">The ID of the insurance rating request record to rate insurance products
                for.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d218613e93 ">
              <code>isIncludeInputs</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d218613e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Boolean</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">Optional. A Boolean value that indicates whether to include rating
                inputs in the individual rating results.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d218613e93 ">
              <code>ratingInputs</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d218613e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>String</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">A
                string that specifies rating inputs and rating details for each relevant
                product.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Outputs

None

## Usage

Sample Request

```json
{
   "inputs":[{
      "ratingInputs": "{"136DI00000000HI": {"ratingInputs": [{"ProductCode": "SampleProductCode", "ProductName": "SampleProductName", "productKey": "01tDI000000ENUTYA4", "ratingType": null, "sfdcUniqueId": "0r6DI00000000y4YAA", "Age": 0, "primaryMemberId": "0r6DI00000000y4YAA", "Gender": "Male" }], "productInfo": "01tDI000000ENUTYA4_01tDI000000ENUTYA4", "configurationName": "ExpressionSetName" }}",
      "aggregationKey": "primaryMemberId",
      "effectiveDate": "07/27/2023",
      "insuranceRatingRequestId": "8zkDI00000000MDYAY"
   }]
}
```