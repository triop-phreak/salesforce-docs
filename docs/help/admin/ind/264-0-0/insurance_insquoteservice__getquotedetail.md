---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6aabdcd400a9ce30388c0cd850a58fbbe608a4bdcfedf1a6bbc3df6ff85dca1f
title: InsQuoteService:getQuoteDetail
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquoteservice__getquotedetail.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getquotedetail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a4796dc9d8467ee5d8e6afe64ab92a5769e181aab75fd07a4ab1e39e699f2eb
description: Use this service to get all of the quote details as JSON.
products:
  - Insurance
release: "264"
---
# InsQuoteService:getQuoteDetail

Use this service to get all of the quote details as JSON.

This service works well for flows that take a saved quote and create either an insurance policy or a health plan from it.

Class: `InsQuoteService`

Method: `getQuoteDetail`

## How It Works

1. The service takes a `quoteId` and finds the quote.
2. The service returns JSON that includes these key: values:
    
    - `quoteDetails`: Quote field values
        
        Includes quote field values with attributes.
    - `insuredItems`: Insured items and insured parties
        
        Includes InsuredItemSpec and InsuredPartySpec quote line details. (Not applicable for Vlocity Health.)
    - `productConfigurationDetail`: Product configurations
        
        Product JSON Structure Model

## Taxes and Fees

Here's how this service works:

- The `taxAmount`, `TaxAmount__c`, `feeAmount`, `FeeAmount__c`, and `TotalAmount__c` fields are returned for each `QuoteLineItem`, if the fields aren’t null.
- The `TotalTaxAmount__c`, `TotalFeeAmount__c`, and `TotalAmount__c` fields are returned for the quote, if the fields aren’t null.
- The `totalTaxFeeAmount` = `TaxAmount__c` + `FeeAmount__c`

## Inputs

The service requires these inputs if the `isForExternal` remote option is set to true. Omit these inputs if `isForExternal` is blank or set to false.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362999e203">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362999e209">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e203 ">
              <code>action</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e209 ">
              <p>Required when isForExternal=true.</p>
              <p>The service uses this value to create the Action node required for the external
                pricing API.</p>
              <p>Possible values: </p>
              <ul>
                <li>
                  <code>submit</code>
                </li>

                <li>
                  <code>reprice</code>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e203 ">
              <code>quoteId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e209 ">
              <p>Required when isForExternal=true.</p>
              <p style="margin-bottom:0;">The ID of the quote to retrieve details for.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362999e292">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362999e298">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e292 ">
              <p style="margin-bottom:0;">
                <code>action</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e298 ">
              <p>Required when isForExternal=true.</p>
              <p>Indicates the action for the external server to do with the Quote.</p>
              <p>Possible values: </p>
              <ul>
                <li>
                  <code>submit</code>
                </li>

                <li>
                  <code>reprice</code>
                </li>

              </ul>
              <p style="margin-bottom:0;">For submit, the <code>Quote</code>’s <code>sourceSystemIdentifer</code>
                is passed. For reprice, the <code>SourceSystemIdentifer</code> of the
                <code>Root QuoteLineItem</code> to be repriced or rated is passed.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e292 ">
              <p style="margin-bottom:0;">
                <code>disableAttributeCategories</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e298 ">
              <p>Optional.</p>
              <p>Show <code>attributeCategories</code> in output JSON.</p>
              <p style="margin-bottom:0;">If this flag is set to true, the <code>getQuoteDetail</code> service omits
                the <code>attributeCategory</code> node from the response and the
                <code>createPolicyVersion</code> service fails to create policy terms. To
                make sure that the <code>createPolicyVersion</code> service creates policy
                terms, set this flag to false.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e292 ">
              <p style="margin-bottom:0;">
                <code>disableChildProducts</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e298 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Show records under <code>childProduct</code> in output JSON.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e292 ">
              <p style="margin-bottom:0;">
                <code>disableOptionalCoverages</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e298 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">When set to true, optional coverages don’t appear as part of a quote in an
                OmniScript.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e292 ">
              <p style="margin-bottom:0;">
                <code>includeOriginalPlan</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e298 ">
              <p>If set to <code>true</code>, includes original products in a renewal.</p>
              <p style="margin-bottom:0;">Otherwise only replacement products are shown.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e292 ">
              <p style="margin-bottom:0;">
                <code>includeOpportunity</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e298 ">
              <p>If set to <code>true</code>, return the quote's opportunity details in a
                separate JSON Node. The fields returned are determined by the field
                set&nbsp;<code>OpportunityDetail</code>.</p>
              <p style="margin-bottom:0;">The default value is <code>false</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e292 ">
              <p style="margin-bottom:0;">
                <code>instanceKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e298 ">
              <p style="margin-bottom:0;">A unique identifier associated with the quote line item that's used to identify
                the instance of a product. The instanceKey is specified manually or
                system-generated. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e292 ">
              <p style="margin-bottom:0;">
                <code>isMultiRoot</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e298 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p>Set to <code>true</code> for quotes that include more than one insurance
                product (plan).</p>
              <p style="margin-bottom:0;">For example, a quote that includes a health plan, a dental plan, and a vision
                plan must have this option set to <code>true</code> to return the details for
                the plans.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e292 ">
              <p style="margin-bottom:0;">
                <code>isForExternal</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e298 ">
              <p style="margin-bottom:0;">If set to <code>true</code>, the service returns the simplified JSON for ease
                of mapping to an external policy admin system.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e292 ">
              <p style="margin-bottom:0;">
                <code>productCode</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e298 ">
              <p style="margin-bottom:0;">Code of the product associated with a Quote Line Item.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e292 ">
              <p style="margin-bottom:0;">
                <code>productSpecId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e298 ">
              <p style="margin-bottom:0;">Id of the product associated with a Quote Line Item.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e292 ">
              <p style="margin-bottom:0;">
                <code>quoteId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e298 ">
              <p>Required.</p>
              <p style="margin-bottom:0;" id="insurance_insquoteservice__getquotedetail__uuid-83af1e49-d9d7-6f1a-6672-dbb4d43b9ba9_para-idm1883247908469102"><a name="insurance_insquoteservice__getquotedetail__uuid-83af1e49-d9d7-6f1a-6672-dbb4d43b9ba9_para-idm1883247908469102"><!-- --></a>The
                <code>QuoteId</code>, or the encrypted <code>QuoteId</code> if the
                request is for a customer.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e292 ">
              <p style="margin-bottom:0;">
                <code>quoteLineItemId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362999e298 ">
              <p style="margin-bottom:0;">Id of the Quote Line Item. Returns only one Quote Line Item with the exact
                matching Id. If other filters are included in the request that don’t meet the
                returned item’s details, no items are returned.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the format of the input JSON:

```
{
  "quoteId": "...",
  "action":  "..."
}
```

Here's an example of the input JSON:

```
{
  "quoteId":"0Q06g0000009YA3CAM"
  "action": "submit"
}
```

## Output JSON (Insurance)

The service returns a JSON that contains these nodes:

- Insured parties and insured items
- Quote details field set
- Product configuration details

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)

Tip

The `quoteDetail` field set exists on several objects, but the InsQuoteService:getQuoteDetail service reads only the field set on the Quote Line Item object when it builds the `productConfigurationDetail` node in the JSON response. Field sets on Product2 object are ignored by this service.

To reduce the payload size and improve the Omniscript performance, add or remove fields in the `quoteDetail` field set. A few Quote Line Item fields such as Product Name, Product Code, Product Id are included by default. We recommend you keep these sets unchanged because they’re essential to a quote.

```
{
  "productConfigurationDetail": {
    "records": [...]
    "totalSize": 1
  },
  "insuredItems": {
    "Driver": [{
        "instanceKey": "Joan Smith",
        "isPrimary": false,
        "isParent": false,
        "LN": "Smith",
        "AGE": 20,
        "FN": "Joan",
        "GENDER": "Female",
        "FirstName": "Joan",
        "LastName": "Smith"
      },
      {
        ...
      }
    ],
    "Auto": [{
        "instanceKey": "2015 Lexus LX250",
        "autoAntiTheft": true,
        "est_annual_mileage": "1-10000",
        "autoLicNum": "Lexus",
        "autoModel": "LX250",
        "autoYear": 2015,
        "BodyClass": "Sedan/Saloon",
        "VehicleType": "PASSENGER CAR",
        "isPrimary": true
        "isParent": false,
      },
      {
        ...
      }
    ]
  },
  "quoteDetail": {
    "attributes": {
      "type": "Quote",
      "url": "/services/data/v43.0/sobjects/Quote/0Q01I000000qeWLSAY"
    },
    "ins_daily4__EffectiveDate__c": "2018-07-27",
    "ins_daily4__TotalSumInsured__c": 0,
    "AccountId": "0011I00000QknfjQAB",
    "ins_daily4__RootItemTotal__c": 0,
    "Id": "0Q01I000000qeWLSAY"
  },
  "error": "OK"
}
```

## Output JSON (Health)

The service returns a JSON that contains these nodes:

- Quote details field set
- Product configuration details

```
{
  "productConfigurationDetail": {
    "records": [...]
    "totalSize": 1
  },
  "quoteDetail": {
    "attributes": {
      "type": "Quote",
      "url": "/services/data/v43.0/sobjects/Quote/0Q01I000000qeWLSAY"
    },
    "ins_daily4__EffectiveDate__c": "2018-07-27",
    "ins_daily4__TotalSumInsured__c": 0,
    "AccountId": "0011I00000QknfjQAB",
    "ins_daily4__RootItemTotal__c": 0,
    "Id": "0Q01I000000qeWLSAY"
  },
  "error": "OK"
}
```