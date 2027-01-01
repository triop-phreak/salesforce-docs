---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 185ea67d66fcd29c7183aeec2846ac135a5db4cddf84eceb4609ccf4402a30ee
title: InsPolicyService:prepareToRenewPolicy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__preparetorenewpolicy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__preparetorenewpolicy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6331c7643fcd744273d2db88d40609d2a2116bf74486c91e9af3353967c22a4e
description: Use this service to calculate the amount required for renewing an existing policy. This service returns renewal premium, taxes, and fees, or the renewal policy JSON without creating a policy.
products:
  - Insurance
release: "264"
---
# InsPolicyService:prepareToRenewPolicy

Use this service to calculate the amount required for renewing an existing policy. This service returns renewal premium, taxes, and fees, or the renewal policy JSON without creating a policy.

Class: `InsPolicyService`

Method: `prepareToRenewPolicy`

## How it Works

1. The service accepts the `policyId` of the policy to be renewed.
2. The service checks for the effective date and expiration date of the renewed policy. If not provided, the service computes these dates using the following logic:
    
    - Effective date = Expiration date of original policy + 1 day
    - Expiration date = Effective date of new policy + Term of the new policy
3. Reprices the policy product using `aggByKey` and `includeInputKey` options.
4. Uses `getPolicyJson` to determine whether only renewal amount components must return or full policy JSON is sent in the response.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d404902e117">
              <p style="margin-bottom:0;">Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d404902e123">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e117 ">
              <p style="margin-bottom:0;">
                <code>policyId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e123 ">
              <p>Required</p>
              <p style="margin-bottom:0;">The ID of the policy that is to be renewed.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e117 ">
              <p style="margin-bottom:0;">
                <code>userInputs</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e123 ">
              <p>Optional</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__preparetorenewpolicy__uuid-0b0337c3-74ef-69ba-2ee5-ae29d823f446_para-idm3283305753683896"><a name="insurance_inspolicyservice__preparetorenewpolicy__uuid-0b0337c3-74ef-69ba-2ee5-ae29d823f446_para-idm3283305753683896"><!-- --></a>The details of the products associated with the policy. For any product, the target format for the&nbsp;<code>userInputs</code>&nbsp;object is obtained from the service listing in the API tab of the product view. The object keys are in the format&nbsp;<code>ProductCode.AttributeCode</code>&nbsp;where the&nbsp;<code>ProductCode</code>&nbsp;is code of the product, associated coverage specs, insured item specs, or rating facts.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d404902e205">
              <p style="margin-bottom:0;">Remote Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d404902e211">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e205 ">
              <p style="margin-bottom:0;">
                <code>aggByKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e211 ">
              <p>Required</p>
              <p>
                <code>PRODUCT.instanceKey</code>
              </p>
              <p>The service sends this option as an input to the calculation procedure, which uses it to complete the calculation with aggregation.</p>
              <p>For example, an auto insurance policy has multiple drivers attached to each insured vehicle. The insured vehicle has a separate instanceKey for each instance in the policy. The <code>aggByKey</code> takes all the instance keys for the vehicles and creates an array of coverage premiums per instanceKey. This array is passed to the calculation procedure so that premiums are calculated correctly.</p>
              <p style="margin-bottom:0;">The service uses this option to reprice the policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e205 ">
              <p style="margin-bottom:0;">
                <code>calculateTaxesAndFees</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e211 ">
              <p>
                Optional</p>
              <p><code>true</code> or <code>false</code> </p>
              <p style="margin-bottom:0;">Set to true to calculates taxes and fees on the renewed policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e205 ">
              <p style="margin-bottom:0;">
                <code>includeInputKeys</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e211 ">
              <p>Required</p>
              <p>A string of comma-separated key-value pairs that the service passes into and out of the calculation procedure.</p>
              <p>These key-value pairs are included in the output product object within the&nbsp;<code>CalculatedPriceData</code>&nbsp;object. They're there to help you parse the calculation results.</p>
              <p style="margin-bottom:0;">The service uses this option&nbsp;to reprice the policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e205 ">
              <p style="margin-bottom:0;">
                <code>getPolicyJson</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e211 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">A boolean flag to determine whether only renewal amount components must return in response or full policy JSON must return.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e205 ">
              <p style="margin-bottom:0;">
                <code>ratingDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e211 ">
              <p>Determines the rating procedure for repricing the policy. If not provided, pricing is done based on the effective date of the modified policy. </p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> You can't pass a specific time for ratingField as the field type is Date. So, the rating date timestamp defaults to 12:00 am. </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e205 ">
              <p style="margin-bottom:0;">
                <code>renewalEffectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e211 ">
              <p>Optional</p>
              <p>The effective date of the renewed policy. If not provided, the value is computed using the following logic:</p>
              <p style="margin-bottom:0;">Expiration date of existing policy&nbsp;+ 1 day</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e205 ">
              <p style="margin-bottom:0;">
                <code>renewalExpirationDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e211 ">
              <p>Optional</p>
              <p>The expiration date of the renewed policy. If not provided, the value is set using the following logic:</p>
              <p style="margin-bottom:0;">Effective date of new policy + Term of the new policy</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e205 ">
              <p style="margin-bottom:0;">
                <code>term</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e211 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">The term of the policy. It help calculates&nbsp;<code>renewalExpirationDate</code>, if not provided in the remote options. InsPolicyService:prepareToRenewPolicy supports only annual policy terms.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e205 ">
              <p style="margin-bottom:0;">
                <code>useLocalTimezone</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d404902e211 ">
              <p>True or False</p>
              <p>The default value is true.</p>
              <p>When the value is set as true, the service uses the local timezone in which the policy is created.</p>
              <p style="margin-bottom:0;">When the value is set as false, the services uses GMT as the timezone.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's an example of the input JSON:

```json
{
   "policyId": "0YT5w000000Y8MNGA0",
   "userInputs": [
      {
        "DRIVER.instanceKey": "Bob Jones",
        "DRIVER.LN": "Jones",
        "DRIVER.GENDER": "Male",
        "DRIVER.FN": "Bobby",
        "DRIVER.AGE": 30,
        "AUTO.instanceKey": "2018 Audi A3",
        "AUTO.autoYear": 2018,
        "AUTO.autoModel": "A4",
        "perAccident": 500
      }
    ]
}  
```

## Output JSON

Here's an example of the output JSON:

```json
{
  "totalFeeForTermDiff": -0.07,
  "totalTaxForTermDiff": 0,
  "totalPremiumForTermDiff": -2.73,
  "newFeeForTerm": 24.93,
  "newTaxForTerm": 0,
  "newPremiumForTerm": 997.27,
  "newFee": 25,
  "newTax": 0,
  "newStandardPremium": 1000
}
```