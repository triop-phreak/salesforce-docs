---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 621316c7d3899fc4eb240d7d37284a5181f0976c9fa117a6dc4d70387856b48f
title: InsPolicyService:getPolicyDetails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__getpolicydetails.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getpolicydetails.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 888e488456e7a225983c73e6b1f295bccd9427153c33ac54aa970c662ba83254
description: Use this service to get the coverages, insured items, pricing, and other information for an existing insurance policy, including optional coverages that weren't selected.
products:
  - Insurance
release: "264"
---
# InsPolicyService:getPolicyDetails

Use this service to get the coverages, insured items, pricing, and other information for an existing insurance policy, including optional coverages that weren't selected.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

To get the policy details, you must have read access to the Insurance Policy records. Configure your sharing settings and sharing rules to provide access to the requested policy record. See [Share Objects and Fields](https://developer.salesforce.com/docs/atlas.en-us.securityimplguide.meta/securityimplguide/security_data_sharing.htm).

For example, you can use this service to get and display existing policy details in a policy modification OmniScript or Integration Procedure.

Class: `InsPolicyService`

Method: `getPolicyDetails`

## How It Works

1. Uses the `policyId` or `assetId` to get the policy record and its associated coverages and insured items.
2. Goes to the product spec associated with the policy to get unselected optional coverage specs.
3. Returns a JSON structure that includes insured items, policy coverages, and optional coverages.

## Surcharges

If the `calculateTaxesAndFees` service is used, the following fields are returned for the following records and for the policy:

For each `AssetCoverage__c`, `AssetInsuredItem__c`, and `AssetPartyRelationship__c` record, the following fields are returned, as long as the fields are not null:

- `taxAmount` and `TaxAmount__c` (values are equivalent)
- `feeAmount` and `FeeAmount__c` (values are equivalent)
- `totalTaxFeeAmount__c` and `totalTaxFeeAmount` (equivalent to `TaxAmount__c` + `FeeAmount__c`)
- `ProratedTaxAmount__c`
- `ProratedFeeAmount__c`
- `TotalAmount__c`
- `TotalProratedAmount__c`

The following fields are returned for the policy if the fields are not null:

- `TotalTaxAmount__c`
- `TotalFeeAmount__c`
- `totalTaxFeeAmount__c` and `TotalTaxFeeAmount` (equivalent to `TotalTaxAmount__c` + `TotalFeeAmount__c`)
- `TotalTaxForTerm__c`
- `TotalFeeForTerm__c`
- `TotalAmount__c`
- `TotalAmountForTerm__c`

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d351655e289">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d351655e295">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d351655e289 ">
              <p>
                <code>assetId
                    </code>
              </p>
              <p>or</p>
              <p style="margin-bottom:0;">
                <code>policyId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d351655e295 ">
              <p>Required.</p>
              <p>The Id of the policy (asset) to get details for.
              </p>
              <p>The sObject type for this Id determines which data model the
                service uses, Asset-based or Salesforce FSC.</p>
              <p>If you provide an
                <code>assetId</code> without specifying <code>getDataDRBundleName</code> or
                <code>getDataCustomClassNameDR</code>, the service uses the Asset-based data
                model automatically.
              </p>
              <p style="margin-bottom:0;">If you provide a <code>policyId</code> without
                specifying <code>getDataDRBundleName</code> or
                <code>getDataCustomClassNameDR</code>, the service uses the Salesforce FSC
                data model automatically.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d351655e289 ">
              <p style="margin-bottom:0;">
                <code>getCoverages</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d351655e295 ">
              <p>
                <code>%instanceKey%</code>
              </p>
              <p style="margin-bottom:0;">Returns
                coverage details for the specified instance only.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d351655e289 ">
              <p style="margin-bottom:0;">
                <code>getDataDRBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d351655e295 ">
              <p>Optional. </p>
              <p>Enter a DataRaptor to use to retrieve policy
                (asset) information. </p>
              <p style="margin-bottom:0;">If you specify both
                <code>getDataDRBundleName</code> and <code>getDataCustomClassName</code>, the
                service uses the specified DataRaptor, not the custom class. If you specify
                <code>getDataDRBundleName</code> but not <code>getDataCustomClassName</code>,
                the service uses the specified DataRaptor, not the default class.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d351655e289 ">
              <p style="margin-bottom:0;">
                <code>getDataCustomClassName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d351655e295 ">
              <p>Optional. </p>
              <p style="margin-bottom:0;">Enter a custom class to use to retrieve policy
                (asset) information. This value overrides the default class used to retrieve
                information.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d351655e289 ">
              <p style="margin-bottom:0;">
                <code>includeTaxesAndFees</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d351655e295 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p>Defaults to
                <code>true</code>.
              </p>
              <p>When set to <code>true</code>, returns tax and
                fee fields in the policy JSON.</p>
              <p style="margin-bottom:0;">If provided and set to
                <code>true</code>, returns <code>AssetPricingAdjustment__c</code> records
                associated with each <code>AssetCoverage__c</code>,
                <code>AssetInsuredItem__c</code>, <code>AssetPartyRelationship__c</code>, or
                Policy via the <code>taxesAndFees</code> field.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d351655e289 ">
              <p style="margin-bottom:0;">
                <code>omitAttributeCategory</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d351655e295 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p style="margin-bottom:0;">When set to
                <code>true</code>, the service does not return attributes for the products
                (insured items, insured parties, coverages) in the policy.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d351655e289 ">
              <p style="margin-bottom:0;">
                <code>omitCoverages</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d351655e295 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p style="margin-bottom:0;">When set to
                <code>true</code>, the service returns insured items, insured parties child
                insured items but not coverages.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service doesn't use the input JSON.

## Output JSON

The service returns an array of records from the policy (asset) object. These records are structured similarly to product records, but include additional fields.

The service also returns records it pulls from the product, including optional coverages that aren't part of the policy object (they weren't selected as coverages for this policy).

```
"totalSize": 1,
"records": [{
    "displaySequence": -1,
    "Id": "02if4000001vM1LAAU",
    "productId": "01tf4000001lKNQAA2",
    "productName": "Watercraft",
    "EffectiveStart": "2018-05-21",
    "EffectiveEnd": "2019-05-20",
    "Price": 20,
    "PricingFormula__c": "wcPropertyNet + wcLiabilityNet + wcUninsuredNet + wcMedPaymentsNet + wcPersonalEffectsNet + wcTrailerNet + wcTowingNet + wcFishingEquipNet + wcBoatLiftNet",
    "ProductCode": "Watercraft",
    "CalculatedPriceData": {
      "ID": "0",
      "wcBoatLiftNet": 20
    },
    "childProducts": {
      "totalSize": 1,
      "records": [...]
    ]
```

In addition to fields described in the Product JSON Structure Model, the output JSON for this service includes the following fields from the policy (asset) object (using the `GetPolicyDetailsFields` field set):

- `productId`
- `productName`
- `EffectiveStart`
- `EffectiveEnd`
- `StandardPremium__c`
- `PricingSource__c`
- `PricingFormula__c`
- `productCode`
- `term`
- `AssetCoverage__c`
    
    All accessible fields
- `AssetInsuredItem__c`
    
    All accessible fields

## Examples

The service is typically used in OmniScripts that modify or cancel policies.