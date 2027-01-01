---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5e31770866b4892f0ad82ccc3375986c6a0817b845ae5e8d058035da05a800c
title: InsClaimItemService:calculateCoverages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimitemservice__calculatecoverages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__calculatecoverages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d448446ace9a796244ebd1cdfa7f02be6fddbb46e109d555227f25ad6873bc0d
description: Use this service to calculate the coverage amount and adjusted amount for a claim line item. These amounts are used as payment amount when the claims adjuster pays the claim line item.
products:
  - Insurance
release: "264"
---
# InsClaimItemService:calculateCoverages

Use this service to calculate the coverage amount and adjusted amount for a claim line item. These amounts are used as payment amount when the claims adjuster pays the claim line item.

The service considers applicable deductibles, copays, coinsurance, and out-of-pocket maximums when creating adjustments.

This service evaluates the Coverage Calculation Formula if one's defined on the coverage spec.

Class: `InsClaimItemService`

Method: `calculateCoverages`

## How It Works

The service uses object interface field names as default input and output for common fields in both Vlocity (`ClaimLineItem__c`) and Salesforce FSC (`ClaimCoveragePaymentDetail`) data models.

This service works differently depending on whether a Coverage Calculation Formula exists on the coverage spec.

When there's no Coverage Calculation Formula present, this service:

1. Uses the following information to get the claim record, the associated policy record, and attribute values for both the claim and the policy.
    
    - `claimId`
    - `claimCoverageId`
    - `claimItemId` (if available)
    - `claimAmount`
2. Calls the [InsPolicyTermsService: process](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicytermsservice__process.htm&release=264.0.0&type=5 "This service retrieves policy terms and calls the policy term's corresponding Attribute Class to process details. For the custom classes, the default method name for the attribute class is - process<Attribute>.") service.
    
    This service calculates all insured obligation amounts (copay/coinsurance, deductible, and out-of-pocket max) and returns this data.
3. Subtracts the insured obligation amounts from the claim amount, if one or more insured obligation amounts exist.
4. Returns the output including the final adjusted amount and child claim items (if any).

When a Coverage Calculation Formula exists on the coverage spec, this service:

- Uses the following information to get the claim record, the associated policy record, and attribute values for both the claim and the policy.
    
    - `claimId`
    - `claimCoverageId`
    - `claimItemId` (if available)
    - `claimAmount`
- Compiles the following objects (including AttributeSelectedValues <productcode.key>) to make them available to the Coverage Calculation Formula on the coverage spec:
    
    - Claim
    - Policy
    - PolicyCoverage
    - InsuredParty
    - InsuredItem
    - InvolvedInjury
    - InvolvedProperty
- Runs the Coverage Calculation Formula.
- Calls the [InsPolicyTermsService: process](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicytermsservice__process.htm&release=264.0.0&type=5 "This service retrieves policy terms and calls the policy term's corresponding Attribute Class to process details. For the custom classes, the default method name for the attribute class is - process<Attribute>.") service.
    
    This service calculates all insured obligation amounts (copay/coinsurance, deductible, and out-of-pocket max) and returns this data.
- Subtracts the insured obligation amounts from the claim amount, if one or more insured obligation amounts exist.
- Returns the output including the final adjusted amount and child claim items (if any).

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d218892e306">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d218892e312">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e306 ">
              <p style="margin-bottom:0;">
                <code>claimId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e312 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The Id of the claim that the service calculates the coverage amount for.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e306 ">
              <p style="margin-bottom:0;">
                <code>claimItemId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e312 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Use this option when you're updating an existing claim line item with
                recalculated coverage and adjusted amounts.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e306 ">
              <p style="margin-bottom:0;">
                <code>claimCoverageId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e312 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The Id of the coverage the service calculates an amount for.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e306 ">
              <p style="margin-bottom:0;">
                <code>additionalInput</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e312 ">
              <p>Required.</p>
              <p>JSON of possible additional input for use in the coverage formulas, to be saved
                in the claim line item record (if saveLineItem is true). It must have the
                following inputs:</p>
              <ul>
                <li>
                  <p>
                    <code>ClaimLineItem.claimAmount</code>
                  </p>
                </li>

                <li>
                  <p>
                    <code>ClaimLineItem.recipientId</code>
                  </p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

This option uses the interface field names described in this table in the input and output for common fields in Vlocity `ClaimLineItem__c` and Salesforce FSC `ClaimCoveragePaymentDetail` data models:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30.03003003003003%">
          <col style="width:69.96996996996997%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d218892e451">
              <p style="margin-bottom:0;">User Interface Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d218892e457">
              <p style="margin-bottom:0;">Common Fields in Vlocity <code>ClaimLineItem__c</code> and Salesforce FSC
                <code>ClaimCoveragePaymentDetail</code> Data Models
              </p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e451 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.name</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e457 ">
              <p style="margin-bottom:0;">Use for <code>ClaimLineItem__c.Name
                    and</code>&nbsp;<code>ClaimCoveragePaymentDetail.Name</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e451 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.claimAmount</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e457 ">
              <p style="margin-bottom:0;">Use for <code>ClaimLineItem__c.ClaimAmount__c&nbsp;</code>
                and&nbsp;<code>ClaimCoveragePaymentDetail.ClaimedAmount</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e451 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.description</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e457 ">
              <p style="margin-bottom:0;">Use for <code>ClaimLineItem__c.Description__c
                    and</code>&nbsp;<code>ClaimCoveragePaymentDetail.Description</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e451 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.recipientId</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e457 ">
              <p style="margin-bottom:0;">Use for <code>ClaimLineItem__c.PayeeAcccountId__c</code>,
                <code>ClaimLineItem__c.PayeeContactId__c</code>,&nbsp;<code>ClaimLineItem.PayeeAccountId__c__c,
                    and</code>&nbsp;<code>ClaimCoveragePaymentDetail.ClaimParticipantRecipientId</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e451 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.benefitType</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e457 ">
              <p style="margin-bottom:0;">Use for <code>ClaimLineItem__c.BenefitType__c
                    and</code>&nbsp;<code>ClaimCoveragePaymentDetail.BenefitName</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e451 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.reserveAmount</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e457 ">
              <p style="margin-bottom:0;">Use for <code>ClaimLineItem__c.ReserveAmount__c&nbsp;</code>
                and&nbsp;<code>ClaimCoveragePaymentDetail.ClaimCoverageReserveDetailId.ReserveAmount</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e451 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.status</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e457 ">
              <p style="margin-bottom:0;">Use for <code>ClaimLineItem__c.Status__c
                    and</code>&nbsp;<code>ClaimCoveragePaymentDetail.Status</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e451 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.type</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e457 ">
              <p style="margin-bottom:0;">Use for <code>ClaimLineItem__c.Type__c
                    and</code>&nbsp;<code>ClaimCoveragePaymentDetail.Type</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e451 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.unitCount</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e457 ">
              <p style="margin-bottom:0;">Use for <code>ClaimLineItem__c.Quantity__c
                    and</code>&nbsp;<code>ClaimCoveragePaymentDetail.LimitUnitCount</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e451 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.uom</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e457 ">
              <p style="margin-bottom:0;">Use for <code>ClaimCoveragePaymentDetail.LimitUnitOfMeasure</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Interface Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e451 ">
              <p style="margin-bottom:0;">
                <code>ClaimLineItem.currencyIsoCode</code>
              </p>
            </td>

            <td data-label="Common Fields in Vlocity ClaimLineItem__c and Salesforce FSC ClaimCoveragePaymentDetail Data Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d218892e457 ">
              <p style="margin-bottom:0;">Use for <code>ClaimLineItem__c.CurrencyIsoCode</code> and
                <code>ClaimCoveragePaymentDetail.CurrencyIsoCode</code>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

For fields not listed here, use the fully qualified name of the field.

Attributes prefixed with ClaimLineItem that have the claim line item's API are saved to the claim line item that is created.

## Input JSON and Output JSON

If out-of-the-box methods of determining the adjusted amount for a payment detail meet your business needs, you can skip this section. But if you want to adjust payment detail amounts in ways that aren’t supported out of the box, this section is for you.

Typically, these out-of-the-box use cases are for scenarios not covered by power attribute classes, such as:

- Conditional deductibles, where two deductibles exist on the same coverage spec. For example, Deductible A applies to a fire damage loss, and Deductible B applies to a flood damage loss. You want the system to determine which deductible to apply to the payment detail at runtime.
- Copay/Coinsurance order of operations. For example, coinsurance and copay both exist on the same coverage spec, and you want to apply the coinsurance before applying the copay on a payment detail.
- Calculation of a payout amount for a benefit type. For example, for a Wellness Visit benefit type, you want the system to calculate a $50 amount for the payment detail.

After you understand `InsClaimItemService: calculateCoverages` output JSON format, you can implement power attribute-like behavior to calculate payout amounts and adjustments without having an underlying power attribute class.

Before we get ahead of ourselves, let’s use a simple example to illustrate the output JSON expected to be returned by `InsClaimItemService: calculateCoverages`. Consider a straightforward use case supported by the out-of-the-box Deductible power attribute class.

Example: $5,000 claimed amount on a policy with a $1,000 deductible

Here’s the input JSON for `InsClaimItemService: calculateCoverages`.

`{  	"claimId": "01t000000000000001", 	"claimCoverageId": "01t000000000000002", 	"claimItemId": "01t000000000000003", 	"additionalInput": { 		"ClaimLineItem.claimAmount": 5000 		"ClaimLineItem.description": "first party claim payment" 		"ClaimLineItem.recipientId": "01t000000000000004" 	} }`

Here’s the output JSON returned by `InsClaimItemService: calculateCoverages`.

`{   	"claimItem": { 		"adjustedAmount": 4000 // loss item adjusted amount 	}, 	"claimLineItemAdjustment": { 		"attributeClass": "Deductible", // policy terms attribute class 		"adjustedAmount": 1000, // policy terms tracking entry postedAmount 		"assetTermId": "a6ERN00000000dg2AA", // policy terms id 		"remainingAmount": 0 // policy terms tracking entry remainingAmount 	} }`

Here’s how user interactions on the Financials tab invoke services, how `InsClaimItemService: calculateCoverages` gets data, and what happens to the data afterwards.

![Illustrates the data flow of this service.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_calculatecoverages_diagram.png)

- (1) On the Financials tab of a claim, a user clicks **New Loss Item** and enters a $5,000 claim amount. Pressing Tab to advance from Claim Amount to the next field invokes `InsClaimItemService: calculateCoverages`. In this example, the JSON output returned from `InsClaimItemService: calculateCoverages` includes these values.
    
    - `claimLineItem: adjustedAmount` The amount paid to the payee after the deductible is subtracted from the claim amount: $5,000-$1,000=$4,000. This value is presented back to the user in the **Adjusted Amount** field on the New Loss Item form.
    - `claimLineItemAdjustment:adjustedAmount` The amount of the adjustment to the claim coverage payment detail, in this case the $1,000 deductible subtracted from the claim amount.
    - `claimLineItemAdjustment:attributeClass` The reason why the amount to be issued to the payee differs from the claimed amount. In our example, the claimed amount is decreased by $1,000 because a $1,000 deductible applies (attributeClass = Deductible).
    - `claimLineItemAdjustment:assetTermId` The policy term for which a policy term tracking entry is created. In our example, it’s the ID of the Deductible policy term.
    - `claimLineItemAdjustment:remainingAmount` The amount to set in the policy term tracking entry, in this case $0 because there’s no deductible remaining after this transaction.
- (2) Clicking **Add** to save the new loss item invokes `InsClaimItemService: add`, which uses returned JSON output from `InsClaimItemService: calculateCoverages` to persist data to ClaimCoveragePaymentDetail, ClaimCoveragePaymentAdjustment, and InsurancePolicyTermTrackingEntry records. (The `InsClaimItemService: update` service works similarly.) Each record includes values related to our example:
    
    - The ClaimCoveragePaymentDetail record has a ClaimCoveragePaymentDetail.ClaimedAmount of $5,000 and a ClaimCoveragePaymentDetail.AdjustedAmount of $4,000.
    - The ClaimCoveragePaymentAdjustment record has a ClaimCoveragePaymentAdjustment.AdjustedReason of Deductible and a ClaimCoveragePaymentAdjustment.AdjustedAmount of $1,000.
    - The InsurancePolicyTermTrackingEntry record has an InsurancePolicyTermTrackingEntry.PostedAmount of $1,000 and an InsurancePolicyTermTrackingEntry.RemainingAmount of $0.

With an understanding of the basic structure of output JSON, you can set up a more advanced use case by introducing logic into the Coverage Calculation Formula in a coverage spec.

Example: On the Details tab of a coverage spec, you enter a Coverage Calculation Formula like this, using the same ClaimLineItem syntax used for `additionalInput`.

InvokeIP('ClaimCoverage\_ClaimCoverageFormula', , INPUT('claimId', ClaimLineItem.claimId) INPUT('benefitType', ClaimLineItem.benefitType), INPUT('quantityCount', ClaimLineItem.unitCount), 'result')

![Illustrates the Coverage Calculation Formula field in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_product_calccoverageformula.png)

At runtime, this formula calls an integration procedure called ClaimCoverage\_ClaimCoverageFormula. This integration procedure expects inputs for claimId, benefitType, and quantityCount, as shown in this sample input JSON for testing the integration procedure:

`{  	"claimId": "a2b4W000007W2pQQAS", 	"benefitType": "Ambulance - Air", 	"quantityCount": "1", }`

The Coverage Calculation Formula specifies that output JSON for the ClaimCoverage\_ClaimCoverageFormula integration procedure is in a node called `result`. As long as the JSON structure in that `result` node conforms to the expected `InsClaimItemService: calculateCoverages` output JSON format, the system behaves exactly as if it’s using an underlying power attribute class: displaying the **Adjusted Amount** to the user and persisting data to ClaimCoveragePaymentDetail, ClaimCoveragePaymentAdjustment, and InsurancePolicyTermTrackingEntry records after the **Add** button is clicked.

In this output JSON example of a $50 payout for a Wellness Visit, the `result` node causes `InsClaimItemService: add` to perform an insert of 50 into ClaimCoveragePaymentDetail.AdjustedAmount.

`{   	"result": { 		"claimLineItem": { 			"adjustedAmount": "50" 			} 	}, }`

Here are some tips for configuring your calculation.

- If your use case involves existing power attribute classes, you can use `InsurancePolicyTerms: getCurrentStandings` to determine how much remains on a policy term before applying an adjustment. This step allows you to apply the correct adjustment and pass back the appropriate assetTermId. In these use cases, configure the JSON structure returned by your integration procedure to include both the claimLineItem and claimLineItemAdjustment nodes.
    
    In the claimLineItemAdjustment node, make sure to:
    
    - Include assetTermId.
    - Include attributeClass.
    
    The `InsClaimItemService: add` service needs both of these values to determine how to create the insurance policy term tracking entry record for that specific power attribute on the policy. For example, a coverage spec with a conditional deductible has two Deductible power attributes: Deductible A for fire and Deductible B for flood. The integration procedure within the Coverage Calculation formula can use `InsurancePolicyTerms: getCurrentStandings` to determine that Deductible A for this policy is $1,000 and Deductible B is $500. Then, based on the cause of loss for this claim, the integration procedure can figure out which deductible to apply. When returning the output JSON, make sure to return the correct assetTermId based on which deductible was applied.
- Some use cases don’t involve the out-of-the-box power attribute classes but still require an adjustment to be made to the payment detail. For example, when a provider bills more than a negotiated rate, you need a ClaimCoveragePaymentAdjustment record to explain why the adjusted payment amount is less than the claimed amount. In these use cases, configure the JSON structure returned by your integration procedure to include both the claimLineItem and claimLineItemAdjustment nodes.
    
    In the claimLineItemAdjustment node:
    
    - Leave out assetTermId because there’s no power attribute class defining this adjustment.
    - Include attributeClass as the adjustment reason (for example, “Overbilling Adjustment”).
    
    The `InsClaimItemService: add` service uses the attributeClass string to populate the ClaimCoveragePaymentDetail.AdjustedReason field even though there’s no related attributeClass.
- If a use case involves a payout amount for a benefit type, there’s no discrepancy between claimed and adjusted amounts. For example, a flat rate of $100/day applies to hospital stays. In these cases, leave the entire claimLineItemAdjustment node out of your JSON.