---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dbb3522b15677a893736038eeee1c37114f14e9a4f66ba88e074cbf25b19250
title: "InsPolicyTermsService: process"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicytermsservice__process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicytermsservice__process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e4fcf66fc01c429525b89774dc26e50e2481cfad8a79702114d5208f281db5a
description: This service retrieves policy terms and calls the policy term's corresponding Attribute Class to process details. For the custom classes, the default method name for the attribute class is - process<Attribute>.
products:
  - Insurance
release: "264"
---
# InsPolicyTermsService: process

This service retrieves policy terms and calls the policy term's corresponding **Attribute Class** to process details. For the custom classes, the default method name for the attribute class is - process<Attribute>.

`Class`: InsPolicyTermsService

`Method`: process

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important

With the Insurance Summer '21 release, the same service supports processing of PowerAttributes for these Salesforce FSC Claim Data Objects:

- Claim
- ClaimCoverage
- ClaimCoverageReserveDetail
- ClaimCoveragePaymentDetail
- ClaimCoveragePaymentAdjustment

## How It Works

1. Based on the inputs **claimId** and **claimCoverageId**, retrieves the policy and policy terms details such as Policy Id, Policy Coverage Id, Insured Id, and Involved Id.
2. The Attribute Class/es is/are instantiated
    
    - For the ClaimLineItemClaimedAmountEntered applicable action flow:
        
        Attribute Classes (if available) are called sequentially each time passing updated parameters, especially the requested amount. The sequence is **Deductible: Out of Pocket Max** then **Copay or Coinsurance: Out of Pocket Max**.
    - For the PaymentAttempted flow and ReserveAdjustmentAttempted flows:
        
        Power attributes of the same attribute classes are collected and checked together. The service throws an error if the requested amount exceeds any one of the limits.
3. Returns data for the policy term to the function that called the service.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49440e154">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49440e160">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d49440e154 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">claimItemData</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49440e160 ">
              <p>List of objects containing the individual claimCoverage or claimItem
                details. The list includes:</p>
              <p><strong class="uicontrol">claimId</strong>
                Required.</p>
              <p><strong class="uicontrol">claimCoverageId</strong>
                Required.</p>
              <p><strong class="uicontrol">isCancelled</strong> Required. Set the default
                value to false. Set it to true only for cancelled payment scenarios. For all other
                scenarios, set it to false.</p>
              <p><strong class="uicontrol">claimItemId</strong> Optional.
                Only if applicableAction is
                <strong class="uicontrol">ClaimLineItemClaimedAmountEntered</strong> for editing or deleting
                the loss item
              </p>
              <p><strong class="uicontrol">newReserveAmount</strong> Optional. Only if
                applicableAction is <strong class="uicontrol">ReserveAdjustmentAttempted</strong> when opening
                a claim coverage in coverage reserve mode or creating or editing a loss item for a
                claim coverage in Reserve Worksheet
                mode.</p>
              <p><strong class="uicontrol">requestedAmount</strong> Optional. The
                <strong class="uicontrol">AdjustedAmount__c</strong> for the
                claimItem
              </p>
              <p><strong class="uicontrol">isOpenCoverage</strong> Optional. True when
                opening a claim coverage. False when used in a claim item or when updating an
                existing claim coverage.</p>
              <p style="margin-bottom:0;"><strong class="uicontrol">isValidation</strong> Optional. Only
                if applicableAction is <strong class="uicontrol">PaymentAttempted</strong>. True when it
                occurs before invoking the <strong class="uicontrol">ClaimInitialPaymentIP</strong>. False
                when this occurs after invoking the
                <strong class="uicontrol">ClaimPaymentIP</strong>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d49440e154 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">applicableAction</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49440e160 ">
              <p>Choose one of the following values for the
                <strong class="uicontrol">Attribute__c.ApplicableAction__c</strong> field:
              </p>
              <ul>
                <li>
                  <p>
                    <strong class="uicontrol">ClaimLineItemClaimedAmountEntered</strong>
                  </p>
                </li>

                <li>
                  <p>
                    <strong class="uicontrol">PaymentAttempted</strong>
                  </p>
                </li>

                <li>
                  <p>
                    <strong class="uicontrol">ReserveAdjustmentAttmpted</strong>
                  </p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the format of the input JSON:

```
{ 
   "claimItemData" : [
		{
			"claimId" : <id>,
			"claimCoverageId" : <id>,
			"claimItemId" : <id>,
			"oldReserveAmount" : <decimal>, 
			"newReserveAmount" : <decimal>, 
			"requestedAmount" : <decimal>, 
			"isOpenCoverage" : <boolean> ,
			"isValidation" : <boolean>
		}
	]
}
```

Here's a sample input JSON:

```
{  
   "claimItemData" : [
		{
			"claimId" : 01t000000000000001"",
			"claimCoverageId" : "01t000000000000002",
			"claimItemId" : "01t000000000000003",
			"oldReserveAmount" : 0, 
			"newReserveAmount" : 1000, 
			"requestedAmount" : 500, 
			"isOpenCoverage" : false
		}
	]
}
```

## Output JSON

Here's the format of the output JSON for the ClaimLineItemClaimedAmountEntered applicable action:

```
{  
   "newEntriesDetails": [
        {
            "remainingValue": <decimal>,
            "postedValue": <decimal>,
            "calculatedInitialValue": <decimal>,
            "attributeScope": <string>,
            "claimItemId": <id>,
            "assetTermName": <string>,
            "attributeCode": <string>,
            "attributeClass": <string>,
            "initialAmount": <decimal>,
            "initialValue": <decimal>,
            "insuredPartyId": <id>,
            "insuredItemId": <id>,
            "involvedPropertyId": <id>,
            "involvedInjuryId": <id>,
            "claimCoverageId": <id>,
            "claimId": <id>,
            "assetTermId": <id>,
            "name": <string>
        },
        { ... },
        { ... }
    ]
}
```

Here's an example of an output JSON for the ClaimLineItemClaimedAmountEntered applicable action:

```
// note: same claim, claim coverage, insured party, involved property. 
// different policy terms details (asset term id, asset term name), term tracking details (initialValue, calculatedInitialValue, postedValue, remainingValue)

{  
   "newEntriesDetails": [
        {
            "remainingValue": 0,
            "postedValue": 50,
            "calculatedInitialValue": 50,
            "attributeScope": "Claim",
            "claimItemId": null,
            "assetTermName": "Deductible Terms",
            "attributeCode": "d6534444-89c9-dbf3-6591-595066dd802e",
            "attributeClass": "Deductible",
            "initialAmount": null,
            "initialValue": 50,
            "insuredPartyId": "01t000000000000001",
            "insuredItemId": null,
            "involvedPropertyId": "01t000000000000002",
            "involvedInjuryId": null,
            "claimCoverageId": "01t000000000000003",
            "claimId": "01t000000000000004",
            "assetTermId": "01t000000000000005",
            "name": "Deductible (Claim)"
        },
        {
            "remainingValue": 50,
            "postedValue": 50,
            "calculatedInitialValue": 50,
            "attributeScope": "Claim",
            "claimItemId": null,
            "assetTermName": "Copay Terms",
            "attributeCode": "atCopay",
            "attributeClass": "Copay",
            "initialAmount": null,
            "initialValue": 100,
            "insuredPartyId": "01t000000000000001",
            "insuredItemId": null,
            "involvedPropertyId": "01t000000000000002",
            "involvedInjuryId": null,
            "claimCoverageId": "01t000000000000003",
            "claimId": "01t000000000000004",
            "assetTermId": "01t000000000000007",
            "name": "Copay (Claim)"
        }
    ]
}
```