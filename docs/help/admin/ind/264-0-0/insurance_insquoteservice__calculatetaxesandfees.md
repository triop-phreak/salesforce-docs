---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9eb3aeb29161a16fd3b94b50e6f59eab4bd7abbc10ccccca7679e9822b083a28
title: InsQuoteService:calculateTaxesAndFees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquoteservice__calculatetaxesandfees.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__calculatetaxesandfees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 230bcda5e1ee439eb604c61f67f324bcdf164051f59bc3204d285cb649ff345b
description: Use this service to calculate and save taxes and fees on a target quote.
products:
  - Insurance
release: "264"
---
# InsQuoteService:calculateTaxesAndFees

Use this service to calculate and save taxes and fees on a target quote.

Tax and fee information is saved on both the quote object and on the quote line item object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

This service isn't supported for guest users.

If a guest user tries to run an OmniScript or Integration Procedure or UI function that uses this service, the service will not run and the guest user will see an error message.

Class: `InsQuoteService`

Method: `calculateTaxesAndFees`

## How It Works

1. Takes the `quoteId`, and the `jurisdictionId` and the `effectiveDate` (if specified) and calculates the taxes and fees to be applied to the quote.
2. If saveChanges is set (or defaulted) to `true`, saves the calculated taxes and fees in one of three ways.
    
    - If a Quote Line Item has calculated taxes and fees, a `QuotePricingAdjustment__c` record representing that tax/fee is saved. The `QuotePricingAdjustment__c` record holds the calculated amount (`Amount__c`), the associated Quote Line Item (`QuoteItemId__c`) and Quote (`QuoteId__c`), the type (`tax` or `fee`; `AdjustmentType__c`), and the associated tax/fee (`PriceListEntryId__c`).
    - If a Quote Line Item or its children have calculated taxes, the sum of the calculated taxes on itself and its children will be stored on the `TaxAmount__c` field.
    - If a Quote Line Item or its children have calculated fees, the sum of the calculated fees on itself and its children are stored on the `FeeAmount__c` field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    If `saveChanges` is set to `false`, the `QuotePricingAdjustment__c` and updates to the Quote Line Item records are not saved.
3. At the Quote level, the sum of all of the tax amounts and fee amounts are stored on the `TotalTaxAmount__c` and `TotalFeeAmount__c` fields respectively.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139167e196">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139167e202">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d139167e196 ">
              <p style="margin-bottom:0;">
                <code>quoteId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d139167e202 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Id of the quote that this service will
                calculate taxes and fees for.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d139167e196 ">
              <p style="margin-bottom:0;">
                <code>jurisdictionIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d139167e202 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Calculates taxes and fees associated with the
                provided jurisdictions only.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d139167e196 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d139167e202 ">
              <p>Optional</p>
              <p>Calculate taxes and fees that become effective
                on the specified date only.</p>
              <p style="margin-bottom:0;">If not provided, the value
                defaults to the target quote's <code>EffectiveDate__c</code>. If
                <code>EffectiveDate__c</code> is null, value defaults to today’s
                date.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d139167e196 ">
              <p style="margin-bottom:0;">
                <code>saveChanges</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d139167e202 ">
              <p>Optional</p>
              <p><code>true</code> or
                <code>false</code>
              </p>
              <p>Defaults to
                <code>true</code>.
              </p>
              <p>If <code>true</code>, saves calculated
                taxes and fees on the quote.</p>
              <p style="margin-bottom:0;">If <code>false</code>, does not
                save the calculated taxes and fees on the quote.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d139167e196 ">
              <code>withTaxFeeRounding</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d139167e202 ">
              <p>Optional</p>
              <p>If true, the calculated tax and fee amounts are rounded to two decimal places by using the half even rounding method.
                If false, rounding is disabled.</p>
              <p style="margin-bottom:0;">Defaults to false.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service doesn't take an input JSON.

## Output JSON

The service returns a JSON representation of the quote containing only product and tax/fee information.

```
{
  "productId": 1,
  "productName": "Product",
  "ProductCode": "P",
  "taxesAndFees": [{
    "Id": 1,
    "Amount__c": 10,
    "PriceListEntryId__c": 11,
    "AdjustmentType__c": "Tax"
  }, {
    "Id": 2,
    "Amount__c": 15,
    "PriceListEntryId__c": 12,
    "AdjustmentType__c": "Fee"
  }],
  "taxAmount": 25
  "feeAmount": 30
  "childProducts": [{
    "productId": 2,
    "productName": "Insured Item",
    "ProductCode": "II",
    "instanceKey": "My Insured Item",
    "taxesAndFees": [{
      "Id": 3,
      "Amount__c": 15,
      "PriceListEntryId__c": 16,
      "AdjustmentType__c": "Tax"
    }],
    "taxAmount": 15
  }, {
    "productId": 3,
    "productName": "Coverage",
    "ProductCode": "C",
    "taxesAndFees": [{
      "Id": 4,
      "Amount__c": 15,
      "PriceListEntryId__c": 21
      "AdjustmentType__c": "Fee"
    }],
    "feeAmount": 15
  }]
}
```