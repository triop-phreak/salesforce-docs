---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 684b4b3b8d62a701d4f63940d855a8774d5f145fd52dfd50a77862ed022a7f2f
title: InsPolicyService:prepareToCancelPolicy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__preparetocancelpolicy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__preparetocancelpolicy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2aa8a5c93b7f2872fb68cf97a50130c17e725cd02aa54c75608c2ac5c884cbcf
description: Use this service to calculate the premium price difference before canceling a policy. The service prorates the premium, fee, and tax amounts, and calculates the premium, fee, and tax refund.
products:
  - Insurance
release: "264"
---
# InsPolicyService:prepareToCancelPolicy

Use this service to calculate the premium price difference before canceling a policy. The service prorates the premium, fee, and tax amounts, and calculates the premium, fee, and tax refund.

This service needs to be invoked before the `InsPolicyService:cancelPolicy` service.

This service works with the Salesforce Financial Services Cloud.

Class: `InsPolicyService`

Method: `prepareToCancelPolicy`

## How It Works

1. Takes the `assetId` or `policyId` and finds the policy to be canceled.
2. Uses the appropriate calculation process based on the `useIsPaidFlag` value.
    
    With `useIsPaidFlag` set to false (deselected), the service prorates the policy's Total Premium For Term, Total Fee For Term, and Total Tax For Term, and calculates refunded amounts based on the Cancellation Date and Policy Paid To Date. If Policy Paid To Date is Null, the service considers the policy paid in full and uses Expiration Date.
    
    With `useIsPaidFlag` set to `true` (selected), the service:
    
    1. Uses payment schedules to calculate the total amount already paid for the policy. The total amount paid for the policy equals the sum of amounts in payment schedules with **Is Paid** set to true (selected). This amount is used in refund calculations.
    2. Prorates the policy's Total Premium For Term, Total Fee For Term, and Total Tax For Term, and calculates refund amounts based on the Cancellation Date and the total amount already paid for the policy.
3. The service takes into consideration if the fees or taxes are refundable or not.
4. Returns the price difference between the original total premium for the policy and the canceled policy in the output JSON.
    
    - The refund amounts are from the policy holder's perspective. A positive amount represents a refund to the policyholder. A negative amount indicates an unpaid amount by the policyholder.
5. If taxes and fees are included in this policy, the `Total Tax For Term`, `Total Fee For Term`, `refundedTax`, and/or `refundedFee` are also included in the output JSON.
    
    If the policy the service is canceling does not include taxes or fees, these fields are omitted from the output JSON.

## Surcharges (Taxes and Fees)

This service (along with the `[InsPolicyService:cancelPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__cancelpolicy.htm&release=264.0.0&type=5 "Use this service to cancel an existing insurance policy.")` service) facilitates prorations and refunds for taxes and fees when a policy is canceled. Here's how that works:

- The `priceDiff` is essentially the refund amount, and uses the formula = (old `GrossWrittenPremium` \- updated `GrossWrittenPremium`) + `refundedTax` + `refundedFee`.
- The updated `GrossWrittenPremium` is the `PremiumAmount` prorated over the policy's effective date and cancellation date.
- The new total amount is equal to the target policy’s `PremiumAmount` plus the `StandardTaxAmount` plus the `StandardFeeAmount`, all prorated to the cancellation date.
- If the target policy has a `StandardTaxAmount`, that value is prorated over the cancellation date and returned via the `TermTaxAmount` field in the output.
- If the target policy has a `StandardFeeAmount`, that value is prorated over the cancellation date and returned via the `TermFeeAmount` field in the output.
- If the target policy has refundable `InsurancePolicySurcharge` or `AssetPricingAdjustment__c` records, the prorated refund amounts are returned via the `refundedTax` and `refundedFee` fields in the output. An `InsurancePolicySurcharge` or `AssetPricingAdjustment__c` is refundable if the associated `PriceListEntry__c` is refundable. The prorated refund amounts are calculated over the cancellation date and the original expiration date.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d375872e301">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d375872e307">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d375872e301 ">
              <p>
                <code>assetId </code>
              </p>
              <p>or</p>
              <p style="margin-bottom:0;">
                <code>policyId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d375872e307 ">
              <p>Required.</p>
              <p>
                <code>%theIdYouAreLookingFor%</code>
              </p>
              <p style="margin-bottom:0;">The Id of the insurance policy to be canceled.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d375872e301 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d375872e307 ">
              <p>Required.</p>
              <p><code>“YYYY-MM-DD HH:MM:SS”</code> or <code>%OmniScriptDataElement%</code>
              </p>
              <p style="margin-bottom:0;">The date the policy will be canceled.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d375872e301 ">
              <p style="margin-bottom:0;">
                <code>getDataDRBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d375872e307 ">
              <p>Optional (FSC only).</p>
              <p id="insurance_inspolicyservice__preparetocancelpolicy__uuid-b4f611d3-8e85-7d8a-9256-8da6649c11be_para-idm71610403621414"><a name="insurance_inspolicyservice__preparetocancelpolicy__uuid-b4f611d3-8e85-7d8a-9256-8da6649c11be_para-idm71610403621414"><!-- --></a>The name of the Omnistudio Data Mapper this service uses to retrieve policy (asset) information.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__preparetocancelpolicy__uuid-b4f611d3-8e85-7d8a-9256-8da6649c11be_para-idm73220807242826"><a name="insurance_inspolicyservice__preparetocancelpolicy__uuid-b4f611d3-8e85-7d8a-9256-8da6649c11be_para-idm73220807242826"><!-- --></a>If you're using Salesforce FSC, you must specify either this option or <code>getDataCustomClassName</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d375872e301 ">
              <p style="margin-bottom:0;">
                <code>getDataCustomClassName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d375872e307 ">
              <p>Optional (FSC only).</p>
              <p id="insurance_inspolicyservice__preparetocancelpolicy__uuid-b4f611d3-8e85-7d8a-9256-8da6649c11be_para-idm74831210864238"><a name="insurance_inspolicyservice__preparetocancelpolicy__uuid-b4f611d3-8e85-7d8a-9256-8da6649c11be_para-idm74831210864238"><!-- --></a>The name of the custom class this service uses to retrieve policy (asset) information.</p>
              <p id="insurance_inspolicyservice__preparetocancelpolicy__uuid-b4f611d3-8e85-7d8a-9256-8da6649c11be_para-idm76441614485650"><a name="insurance_inspolicyservice__preparetocancelpolicy__uuid-b4f611d3-8e85-7d8a-9256-8da6649c11be_para-idm76441614485650"><!-- --></a>If you're using Salesforce FSC, you must specify either this option or <code>getDataDRBundleName</code>.</p>
              <p style="margin-bottom:0;">Default value is set to <code>GetInsurancePolicy</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d375872e301 ">
              <code>useIsPaidFlag</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d375872e307 ">
              <p>Optional.</p>
              <p>true or false</p>
              <p>If true, the new pro-ration logic is used (which considers payment schedules).</p>
              <p>If false, the existing pro-ration logic is used (which uses cancellation date and paidToDate).</p>
              <p style="margin-bottom:0;">Default value is set to false. </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service takes an input JSON that includes the `effectiveDate` (date to be canceled).

`{     "Id": "02i6g000002f07VAAQ",     "effectiveDate": "08/12/2019" }`

## Output JSON

The service returns the price difference calculated for the policy with the new cancellation date.

`{   "Id": "02i6g000002f07VAAQ",   "output": {     "refundedFee": -3.68,     "totalFeeForTerm": 14.06,     "refundedTax": -37.93,     "totalTaxForTerm": 144.84,     "aggregateTotalPremiumForTerms": 4002.28,     "priceDiff": -420.97,     "totalPremiumForTerm": 1448.44,     "errorCode": "INVOKE-200",     "error": "OK"   } }`

## Output Keys and Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d375872e515">
              <p style="margin-bottom:0;">Output</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d375872e521">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d375872e515 ">
              <p style="margin-bottom:0;">
                <code>Id</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d375872e521 ">
              <p style="margin-bottom:0;">The Id of the Policy (Asset) or InsurancePolicy that was updated.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d375872e515 ">
              <p style="margin-bottom:0;">
                <code>output</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d375872e521 ">
              <ul>
                <li>
                  <p><code>totalPremiumForTerm</code>: the prorated Total Premium For Term</p>
                </li>

                <li>
                  <p><code>totalFeeForTerm</code>: the prorated Total Fee For Term</p>
                </li>

                <li>
                  <p><code>totalTaxForTerm</code>: the prorated Total Tax For Term</p>
                </li>

                <li>
                  <p><code>aggregateTotalPremiumForTerms</code>: the sum of the Total Premium For Term of all Policy versions and the prorated Total Premium For Term of the current version being canceled</p>
                </li>

                <li>
                  <p><code>refundedFee</code>: the amount of fees to be refunded</p>
                </li>

                <li>
                  <p><code>refundedTax</code>: the amount of taxes to be refunded</p>
                </li>

                <li>
                  <p><code>priceDiff</code>: the total amount of premiums, fees and taxes for refund</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>