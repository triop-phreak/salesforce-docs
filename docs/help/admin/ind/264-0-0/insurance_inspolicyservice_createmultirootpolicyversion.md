---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86bae25d31f882923ee7d2a47800ab2071fae6bf89fc49b33bfeda4774385d19
title: InsPolicyService:createMultiRootPolicyVersion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice_createmultirootpolicyversion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_createmultirootpolicyversion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64e52406ddbb73e93e3832fc26a8c7f11f6079b68dc91f4eeef9943b2cd07d61
description: Use this service to endorse a multi-root policy from an endorsed quote.
products:
  - Insurance
release: "264"
---
# InsPolicyService:createMultiRootPolicyVersion

Use this service to endorse a multi-root policy from an endorsed quote.

The service uses the `quoteId` and `effectiveDate` options and triggers an asynchronous batch job to issue a new policy version and update the previous policy version.

Class: `InsPolicyService`

Method: `createMultiRootPolicyVersion`

## How It Works

The service:

1. Uses the `quoteId` and `effectiveDate` options to endorse a multi-root policy.
2. Generates child policies for each root product.
3. Aggregates premiums, taxes, and fees from the child policies into the parent policy.
4. Shortens and prorates the previous policy version based on dates for both parent and child policies.
5. When `createTransaction` set to true, the service:
    
    1. Creates transactions for parent and child policies.
    2. Calculates the transaction amount for the child policies as the difference between the current term amount and the previous term amount for the root product.
    3. Calculates the transaction amount for the parent policy as the sum of the values from each child policy.
    4. Specifies the transaction name and type in the `transactionType` option. If no value is specified, it defaults to Changed/Endorsed.

## Additional Fields

- Users can override the policy field values by passing `additionalFields` as an option.
- Additional fields are supported for both parent and child policies at the root-policy level.
- The `additionalFields` option updates fields only at the Insurance Policy object level.
- For multi-root policy endorsements, these changes affect only the new policy version, leaving the previous version unchanged.
- The child policy uses the product code as an identifier for the product in the `additionalFields` JSON structure.
- The parent multi-root policy uses the MULTI\_ROOT\_PARENT\_POLICY as an identifier in the `additionalFields` JSON structure.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d392924e208">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d392924e214">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d392924e208 ">
              <p style="margin-bottom:0;">
                <code>quoteId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d392924e214 ">
              <p>Required</p>
              <p style="margin-bottom:0;">The ID of the endorsed quote from which the policy is to be created.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d392924e208 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d392924e214 ">
              <p>Required</p>
              <p style="margin-bottom:0;">The effective date of the new policy version.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d392924e208 ">
              <p style="margin-bottom:0;">
                <code>createTransaction</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d392924e214 ">
              <p>Optional</p>
              <p dir="ltr">A Boolean flag to indicate if parent and child
                transactions must be created for the policy.</p>
              <p style="margin-bottom:0;">Default is
                <strong>False.</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d392924e208 ">
              <p style="margin-bottom:0;">
                <code>transactionType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d392924e214 ">
              <p>Optional</p>
              <p dir="ltr">Transaction name and type, applicable only when
                <code>createTransaction</code> is True.
              </p>
              <p style="margin-bottom:0;" dir="ltr">Default is <strong>Changed/Endorsed</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d392924e208 ">
              <p style="margin-bottom:0;">
                <code>additionalFields</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d392924e214 ">
              <p>Optional</p>
              <p style="margin-bottom:0;" dir="ltr">A JSON structure that maps policy product codes to policy fields and
                their respective values.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service doesn't take an input JSON.

Here’s a sample of the `additionalFields` JSON.

`"additionalFields": {       "MULTI_ROOT_PARENT_POLICY": {         "name": "parent policy",         "term": "Annual"       },       "AUTOROOT": {         "name": "test",         "year": "2024"       },       "COMMERCIAL": {         "name": "Commercial",         "type": "Comprehensive"       }     }` 

## Output

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d392924e377">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d392924e383">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d392924e377 ">
              <p style="margin-bottom:0;">
                <code>jobId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d392924e383 ">The ID of the asynchronous batch job.</td>

          </tr>
        </tbody>
      </table>

## Output JSON

Here's the sample output JSON.

`{  "jobId": "7073t0000BNGivxAQD" }`