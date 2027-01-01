---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5991f631118b41dccbcd8c81fc1ad2f80b048fa50bf2117046cec3f2bdbcf2b6
title: InsPolicyService:calculateTaxesAndFees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__calculatetaxesandfees.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__calculatetaxesandfees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46bf3ceec51216ad5dc472dc424cb6a83b64a1c1fa36ffc2d7bfcc02f9562a84
description: Use this service to calculate and save taxes and fees on a target asset (policy).
products:
  - Insurance
release: "264"
---
# InsPolicyService:calculateTaxesAndFees

Use this service to calculate and save taxes and fees on a target asset (policy).

Class: `InsPolicyService`

Method: `calculateTaxesAndFees`

Tax and fee information is saved on the asset (policy) object, and on the `AssetCoverage__c`, `AssetInsuredItem__c`, and `AssetPartyRelationship__c` fields.

This service also saves itemized taxes as described in step 3 below.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

This service supports the Salesforce Financial Services Cloud.

## How It Works

1. The service takes the `assetId`, the `effectiveDate` (or `EffectiveDate_c` on the target policy, or today's date if the value is null).
2. Based on the taxes and fees items associated with the policy, the coverages, and/or the insured items, either does the simple calculation specified or calls the calculation procedure or Integration Procedure required to calculate the taxes and fees.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    This service can also call external systems to calculate taxes and fees. Specify these systems when you [set up taxes and fees](https://help.salesforce.com/s/articleView?id=ind.insurance_taxes_and_fees_608285.htm&release=264.0.0&type=5 "Calculate applicable taxes on Vlocity Insurance quotes and policies, and applicable fees on Vlocity Health and Vlocity Insurance quotes and policies.").
3. If saveChanges is set (or defaulted) to `true`, saves the calculated taxes and fees in one of three ways.
    
    - If an `AssetItem` has calculated taxes and fees, the service saves an `AssetPricingAdjustment__c` record representing that tax/fee.
        
        The `AssetPricingAdjustment__c` record holds the calculated amount (`Amount__c`), the associated `AssetItem` (`AssetCoverageId__c`/`AssetInsuredItemId__c`/`AssetPartyRelationshipId__c`) and `Asset` (`AssetId__c`) , the type (tax or fee; `AdjustmentType__c`), and the associated tax/fee (`PriceListEntryId__c`).
        
        `AssetPricingAdjustment__c` has an associated `AssetItem`, so the `ApplicableItemType__c` field will also be set. This setting indicates which item type is applicable: Coverage, Insured Item, or Party Relationship.
        
        If the `transactionId` option is specified, the `AssetTransactionId__c` field is set to the `transactionId` value.
    - If an `AssetItem` or its children have calculated taxes, the sum of the calculated taxes on itself and its children will be stored on the `TaxAmount__c` field.
    - If an `AssetItem` or its children have calculated fees, the sum of the calculated fees on itself and its children will be stored on the `FeeAmount__c` field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    If `saveItemizedTaxesAndFees` is set to `false`, the `AssetPricingAdjustment__c` records are not saved. The `TotalTaxAmount__c` and `TotalFeeAmount__c` amounts on the asset (policy) is set to 0. All other values are still saved.
4. At the Asset level, the sum of all of the tax amounts and fee amounts are stored on the `TotalTaxAmount__c` and `TotalFeeAmount__c` fields respectively.
5. If the target asset (policy) is not the original version of the policy, the tax and fee amounts will be prorated based on the asset’s `EffectiveDate__c` and `ExpirationDate__c`. The prorated tax and fee amounts for an `AssetItem` is stored on the `ProratedTaxAmount__c` and `ProratedFeeAmount__c` fields. The prorated tax and fee amounts for the asset are stored on the `TotalTaxForTerm__c` and `TotalFeeForTerm__c` fields.
6. If a `transactionId` option is provided, the change in total prorated tax and fee amounts (the sum of the prorated tax and fee amounts across the target asset version and all previous versions of the asset) between the current asset version and the previous asset versions are stored on the target transaction’s `TaxAmount__c` and `FeeAmount__c` fields respectively.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d174547e309">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d174547e315">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d174547e309 ">
              <p style="margin-bottom:0;">
                <code>assetId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174547e315 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Id of the asset (policy) this service will
                calculate taxes and fees for.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d174547e309 ">
              <p style="margin-bottom:0;">
                <code>transactionId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174547e315 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">The specified transaction will be updated with
                calculated tax and fee amounts.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d174547e309 ">
              <p style="margin-bottom:0;">
                <code>jurisdictionIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174547e315 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Calculates taxes and fees associated with the
                provided jurisdictions only.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d174547e309 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174547e315 ">
              <p>Optional</p>
              <p>Calculate taxes and fees that are effective on
                the specified date only.</p>
              <p style="margin-bottom:0;">If not provided, the value defaults
                to the target policy’s <code>EffectiveDate__c</code>. If
                <code>EffectiveDate__c</code> is null, value defaults to today’s
                date.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d174547e309 ">
              <p style="margin-bottom:0;">
                <code>saveChanges</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174547e315 ">
              <p>Optional</p>
              <p><code>true</code> or
                <code>false</code>
              </p>
              <p>Defaults to
                <code>true</code>.
              </p>
              <p>If <code>true</code>, persist calculated
                taxes and fees on the policy (asset).</p>
              <p style="margin-bottom:0;">If <code>false</code>,
                do not persist the calculated taxes and fees on the policy
                (asset).</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service doesn't take an input JSON.

## Output JSON

The service returns the itemized taxes and fees in the product/child product hierarchy. Here's an example:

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