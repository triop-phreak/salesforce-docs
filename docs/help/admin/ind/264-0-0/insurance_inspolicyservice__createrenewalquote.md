---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8a9ecbfe0a3fdb0fa1e6cbaf22f286dd7287a665d2fbc0de7fc937a85e4ca5c
title: InsPolicyService:createRenewalQuote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__createrenewalquote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createrenewalquote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f8264620b0b79eb0bbd760a998036e298fc07e79ff791ca72c4d33539a0adc7
description: Use this service to create a renewal quote for an existing policy.
products:
  - Insurance
release: "264"
---
# InsPolicyService:createRenewalQuote

Use this service to create a renewal quote for an existing policy.

Class: `InsPolicyService`

Method: `createRenewalQuote`

## How it Works

1. The service accepts the `policyId` of the policy to be renewed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    The service passes `userInputs` to determine additional rating factors for recalculating the price. Also, the service uses the `additionalFields` node to populate additional fields on the quote object, which otherwise aren’t part of this service.
2. The service checks for the effective date and expiration date of the renewed policy. If not provided, the service computes these dates using the following logic:
    
    - Effective date = Expiration date of original policy + 1 day
    - Expiration date = Effective date of new policy + Term of the new policy
3. Reprices the policy product using `aggByKey` and `includeInputKey` options.
4. The service creates an Opportunity record using the `OpportunityDetails JSON` node from the input. See sample input JSON. This node accepts only these three mandatory fields:
    
    - Name
    - StageName
    - CloseDate
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note Additional opportunity fields cannot be included in this node. However, you can update the opportunity record with additional details after the renewal quote is generated.
5. The service creates a quote of type 'Renewal' and links it to the opportunity record created in the previous step.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d264210e159">
              <p style="margin-bottom:0;">Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d264210e165">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e159 ">
              <p style="margin-bottom:0;">
                <code>policyId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e165 ">
              <p>Required</p>
              <p style="margin-bottom:0;">The ID of the policy that is to be renewed.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e159 ">
              <p style="margin-bottom:0;">
                <code>userInputs</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e165 ">
              <p>Optional </p>
              <p style="margin-bottom:0;">The details of the products associated with the policy. For any product, the target format for the&nbsp;<code>userInputs</code>&nbsp;object is obtained from the service listing in the API tab of the product view. The object keys are in the format&nbsp;<code>ProductCode.AttributeCode</code>&nbsp;where the&nbsp;ProductCode&nbsp;is code of product, associated coverage specs, insured item specs, or rating facts.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e159 ">
              <p style="margin-bottom:0;">
                <code>additionalFields</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e165 ">
              <p>Optional </p>
              <p style="margin-bottom:0;">The key-value pairs of the additional fields that aren’t a part of this service. These fields populate on the quote object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e159 ">
              <p style="margin-bottom:0;">
                <code>opportunityDetails</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e165 ">
              <p style="margin-bottom:0;">The details of renewal opportunity, which is linked to the renewal quote. If this node isn’t present, then the service takes up the opportunity details from the opportunity linked to the source quote of the original policy.</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d264210e281">
              <p style="margin-bottom:0;">Remote Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d264210e287">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e281 ">
              <p style="margin-bottom:0;">
                <code>aggByKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e287 ">
              <p>Required</p>
              <p>
                <code>PRODUCT.instanceKey</code>
              </p>
              <p>The service sends this option as an input to the calculation procedure, which uses it to complete the calculation with aggregation. </p>
              <p>For example, an auto insurance policy has multiple drivers attached to each insured vehicle. The insured vehicle has a separate instanceKey for each instance in the policy. The <code>aggByKey</code> takes all the instance keys for the vehicles and creates an array of coverage premiums per <code>instanceKey</code>. This array is passed to the calculation procedure so that premiums are calculated correctly.</p>
              <p style="margin-bottom:0;">The service uses this option to reprice the policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e281 ">
              <p style="margin-bottom:0;">
                <code>failOnRatingFailure</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e287 ">
              <p>Optional</p>
              <p>Specifies whether the service should fail if rating doesn't return a result during renewal.</p>
              <p style="margin-bottom:0;">When true, the service stops and returns an error. When false, the service continues and creates the renewal quote without a rating result.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e281 ">
              <p style="margin-bottom:0;">
                <code>includeInputKeys</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e287 ">
              <p>Required</p>
              <p>A string of comma-separated key-value pairs that the service passes into and out of the calculation procedure. </p>
              <p>These key-value pairs are included in the output product object within the&nbsp;<code>CalculatedPriceData</code> object. They're there to help you parse the calculation results.</p>
              <p>Only keys used by the calculation procedure have a value in the results.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createrenewalquote__uuid-73b20235-f41d-bb47-1c8b-8db159d779e6_para-idm3283305754089112"><a name="insurance_inspolicyservice__createrenewalquote__uuid-73b20235-f41d-bb47-1c8b-8db159d779e6_para-idm3283305754089112"><!-- --></a>The service uses this option to reprice the policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e281 ">
              <p style="margin-bottom:0;">
                <code>pricebook</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e287 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">The name of the <code>PriceBook2</code> record assigned to&nbsp;<code>Quote.Pricebook2Id</code>. The default is standard.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e281 ">
              <p style="margin-bottom:0;">
                <code>renewalEffectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e287 ">
              <p>Optional</p>
              <p>Effective date of the renewed policy. If not provided, the value is computed using the following logic:</p>
              <p style="margin-bottom:0;">Expiration date of existing policy&nbsp;+ 1 day</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e281 ">
              <p style="margin-bottom:0;">
                <code>renewalExpirationDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e287 ">
              <p>Optional</p>
              <p>Expiration date of the renewed policy. If not provided, the value is set using the following logic:</p>
              <p style="margin-bottom:0;">Effective date of new policy + Term of new policy</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e281 ">
              <p style="margin-bottom:0;">
                <code>term</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d264210e287 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">The term of the policy. It help calculates&nbsp;<code>renewalExpirationDate</code>, if not provided in the remote options. InsPolicyService:createRenewalQuote supports only annual policy terms.</p>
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
    },
    "OpportunityDetails": {
      "Name": "Renewal Opportunity",
      "StageName": "Qualification",
      "CloseDate": "2023-04-04"
    }
}
```

## Output JSON

The `quoteId` and `opportunityId` of the renewal quote.

Here's an example of the output JSON:

```json
{
  "quoteId": "0Q0B0000000A0YEKA0",
  "opportunityId": "006B0000006zdiAIAQ",
}
```