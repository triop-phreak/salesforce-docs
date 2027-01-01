---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36e49664812a1647eb26ef7a589e7ad281956ad37434b9fb701e2887f1bf71d1
title: InsPolicyService:createRenewalPolicy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__createrenewalpolicy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createrenewalpolicy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61389af22462db8a5b8a37a44a5dd17f497410c9ea972923c34029157450c276
description: Use this service to create a renewal policy from an existing policy.
products:
  - Insurance
release: "264"
---
# InsPolicyService:createRenewalPolicy

Use this service to create a renewal policy from an existing policy.

Class: `InsPolicyService`

Method: `createRenewalPolicy`

## How it Works

1. The service accepts the `policyId` of the policy to be renewed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    The service passes `userInputs` to determine additional rating factors for recalculating the price. Also, the service uses the `additionalFields` node to populate additional fields on the policy object, which otherwise aren’t part of this service.
2. The service checks for the effective date and expiration date of the renewed policy. If not provided, the service computes these dates using the following logic:
    
    - Effective date = Expiration date of original policy + 1 day
    - Expiration date = Effective date of new policy + Term of the new policy
3. Reprices the policy product using `aggByKey` and `includeInputKey` options.
4. The service uses `includePaymentSchedule` and `includeRevenueSchedule` to determine whether the payment schedule and the revenue schedule must be created on renewed policy. If no options are specified, then the same settings are inherited from the previous policy.
5. The service creates a policy and marks it as renewed policy.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

The service additionally supports renewal of policies where the original policy version has a duration of less than 365 days, or less than 366 days in a leap year. However, on renewal the policy duration is 365 days, or 366 days for a leap year. See [Considerations and Limitations for Insurance Policies](https://help.salesforce.com/s/articleview?id=ind.insurance_considerations_and_limitations_for_insurance_policies.htm&type=5).

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d403622e148">
              <p style="margin-bottom:0;">Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d403622e154">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e148 ">
              <p style="margin-bottom:0;">
                <code>policyId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e154 ">
              <p>Required</p>
              <p style="margin-bottom:0;">The ID of the policy that is to be renewed.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e148 ">
              <p style="margin-bottom:0;">
                <code>userInputs</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e154 ">
              <p>Optional</p>
              <p>The details of the products associated with the policy. For any product, the target format for the&nbsp;<code>userInputs</code>&nbsp;object is obtained from the service listing in the API tab of the product view. The object keys are in the format&nbsp;<code>ProductCode.AttributeCode</code>&nbsp;where the&nbsp;ProductCode&nbsp;is code of product, associated coverage specs, insured item specs, or rating facts.</p>
              <p style="margin-bottom:0;">If no userInputs are provided, the renewal service takes the existing policy's information and reproduces it in the renewed policy. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e148 ">
              <p style="margin-bottom:0;">
                <code>additionalFields</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e154 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">The key-value pairs of the additional fields that aren’t a part of this service. These fields populate on the policy object.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Remote Options

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note All the remote options used in `InsProductService:repriceProduct` can also be used with this service.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d403622e263">
              <p style="margin-bottom:0;">Remote Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d403622e269">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e263 ">
              <p style="margin-bottom:0;">
                <code>renewalExpirationDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e269 ">
              <p>Optional</p>
              <p>The expiration date of the renewed policy. If not provided, the value is set using the following logic:</p>
              <p style="margin-bottom:0;">Effective date of new policy + Term of new policy</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e263 ">
              <p style="margin-bottom:0;">
                <code>renewalEffectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e269 ">
              <p>Optional</p>
              <p>The effective date of the renewed policy. If not provided, the value is computed using the following logic:</p>
              <p>Expiration date of existing policy&nbsp;+ 1 day</p>
              <p style="margin-bottom:0;">If you're using the Insurance Industries Extension package, the timestamp value in the <code>renewalEffectiveDate</code> option is ignored. Instead, the effective date timestamp value is set to 12:00 a.m. of the selected effective date, and the expiration date value is set to 11:59 p.m. for the selected expiration date. The timestamp is set by using the user's specified timezone.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e263 ">
              <p style="margin-bottom:0;">
                <code>aggByKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e269 ">
              <p>Required</p>
              <p>
                <code>PRODUCT.instanceKey</code>
              </p>
              <p>The service sends this option as an input to the calculation procedure, which uses it to complete the calculation with aggregation.</p>
              <p>For example, an auto insurance policy has multiple drivers attached to each insured vehicle. The insured vehicle has a separate instanceKey for each instance in the policy. The aggByKey takes all the instance keys for the vehicles and creates an array of coverage premiums per instanceKey. This array is passed to the calculation procedure so that premiums are calculated correctly.</p>
              <p style="margin-bottom:0;">The service uses this value to reprice the policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e263 ">
              <code>calculateTaxesAndFees</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e269 ">
              <p>Optional.</p>
              <p>Default value is <code>true</code>.</p>
              <p style="margin-bottom:0;">Set to <code>true</code> to calculate taxes and fees.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e263 ">
              <p style="margin-bottom:0;">
                <code>createTransaction</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e269 ">
              <p>Optional.</p>
              <p>True&nbsp;or&nbsp;False</p>
              <p>Defaults to&nbsp;False.</p>
              <p style="margin-bottom:0;">If&nbsp;true, the service creates a transaction that is used by the revenue schedule services.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e263 ">
              <p style="margin-bottom:0;">
                <code>failOnRatingFailure</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e269 ">
              <p>Optional</p>
              <p>Specifies whether the service should fail if rating doesn't return a result during renewal.</p>
              <p style="margin-bottom:0;">When true, the service stops and returns an error. When false, the service continues and creates the renewal policy without a rating result.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e263 ">
              <p style="margin-bottom:0;">
                <code>includeInputKeys</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e269 ">
              <p>Required</p>
              <p>A string of comma-separated key-value pairs that the service passes into and out of the calculation procedure.</p>
              <p>These key-value pairs are included in the output product object within the&nbsp;<code>CalculatedPriceData</code>&nbsp;object. They're there to help you parse the calculation results.</p>
              <p>Only keys used by the calculation procedure have a value in the results.</p>
              <p style="margin-bottom:0;">The service uses <code>includeInputKeys</code>&nbsp;to reprice the policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e263 ">
              <p style="margin-bottom:0;">
                <code>includePaymentSchedule</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e269 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">If true, the service creates a payment schedule on renewed policy. If no value is provided, the service creates a payment schedule on renewed policy only if it's present for the original policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e263 ">
              <p style="margin-bottom:0;">
                <code>includeRevenueSchedule</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e269 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">If true, the service creates a revenue schedule on renewed policy. If no value is provided, the services create a payment schedule on renewed policy only if it's present for the original policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e263 ">
              <p style="margin-bottom:0;">
                <code>paymentCalculationMethod</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e269 ">
              <p>Required, if the value of&nbsp;<code>includePaymentSchedule</code>&nbsp;is&nbsp;true.</p>
              <p style="margin-bottom:0;">Overrides the policy's&nbsp;<code>Premium Calculation Method</code>&nbsp;value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e263 ">
              <p style="margin-bottom:0;">
                <code>paymentFrequency</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e269 ">
              <p>Required if&nbsp;the value of <code>includePaymentSchedule</code>&nbsp;is&nbsp;true.</p>
              <p style="margin-bottom:0;">Overrides the policy's&nbsp;<code>PremiumFrequency</code>&nbsp;value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e263 ">
              <p style="margin-bottom:0;">
                <code>paymentType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e269 ">
              <p>Required if&nbsp;the value of <code>includePaymentSchedule</code>&nbsp;is&nbsp;true.</p>
              <p style="margin-bottom:0;">Overrides the policy's&nbsp;<code>Premium Payment Type</code>&nbsp;value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e263 ">
              <p style="margin-bottom:0;">
                <code>ratingDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e269 ">
              <p>Determines the rating procedure for pricing of the renewed policy. If not provided, then pricing is done based on the effective date of the renewed policy.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> You can't pass a specific time for ratingField as the field type is Date. So, the rating date timestamp defaults to 12:00 am.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e263 ">
              <p style="margin-bottom:0;">
                <code>term</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e269 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">The term of the policy. It help calculates&nbsp;<code>renewalExpirationDate</code>, if not provided in the remote options. InsPolicyService:createRenewalPolicy supports only annual policy terms..</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e263 ">
              <p style="margin-bottom:0;">
                <code>useLocalTimezone</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d403622e269 ">
              <p>True or False</p>
              <p>The default value is true. </p>
              <p>When the value is set as true, the service uses the local timezone in which the policy is created. </p>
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
    ],
   "additionalFields": {
      "BillingName": "John Smith",
      "Description": "This is a renewal quote",
      "Phone": "123456789"
    }
}    
```

## Output JSON

Here's an example of the output JSON:

```json
{
  "snapshotId": [
    "00P5w00001fKlqEEAS"
  ],
  "InsurancePolicy": [
    "0YT5w000000Y8tTGAS"
  ]
  "error": "OK"
}
```