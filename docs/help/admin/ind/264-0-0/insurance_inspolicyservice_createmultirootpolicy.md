---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 345f7ff1546e736834f47964bb686a32e64a3631f55c69bed375dd739f5199e7
title: InsPolicyService:createMultiRootPolicy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice_createmultirootpolicy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_createmultirootpolicy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fecbb17a0df1e43084a81c69e741f70050f4460852e10da13c3cfa69b202c4d1
description: Use this service to issue a multi-root policy from a quote.
products:
  - Insurance
release: "264"
---
# InsPolicyService:createMultiRootPolicy

Use this service to issue a multi-root policy from a quote.

Class: `InsPolicyService`

Method: `createMultiRootPolicy`

## How It Works

The service:

1. Uses the `quoteId` and `effectiveDate` options to issue a multi-root policy.
2. Generates child policies for each root product.
3. Consolidates premiums, taxes, and fees from the child policies into the parent policy.
4. Creates the necessary transactions if `createTransaction` is set to true.
5. Consolidates these transactions into the parent multi-root policy.

## Additional Fields

- Users can override the policy field values by using the `additionalFields` option.
- Additional fields are supported for both parent and child policies at the root-policy level.
- The `additionalFields` option updates fields only at the Insurance Policy object level.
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d419148e161">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d419148e167">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e161 ">
              <p style="margin-bottom:0;">
                <code>quoteId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e167 ">
              <p>Required</p>
              <p style="margin-bottom:0;">The ID of the quote from which the policy is to be created.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e161 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e167 ">
              <p>Required</p>
              <p style="margin-bottom:0;">The effective date of the policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e161 ">
              <p style="margin-bottom:0;">
                <code>endDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e167 ">
              <p>Optional</p>
              <p style="margin-bottom:0;" dir="ltr">The end date of the policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e161 ">
              <p style="margin-bottom:0;">
                <code>createTransaction</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e167 ">
              <p>Optional</p>
              <p dir="ltr">A Boolean flag to indicate if parent and child
                transactions must be created for the policy.</p>
              <p style="margin-bottom:0;">Default is
                <strong>False.</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e161 ">
              <p style="margin-bottom:0;">
                <code>transactionType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e167 ">
              <p>Optional</p>
              <p dir="ltr">Transaction name and type, applicable only when <code>createTransaction</code> is
                True.</p>
              <p style="margin-bottom:0;">Default is
                <strong>Sold Policy</strong>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e161 ">
              <p style="margin-bottom:0;">
                <code>createContactForParticipants</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e167 ">
              <p>Optional</p>
              <p dir="ltr">A Boolean flag to determine if contact records must
                be created for the participant.</p>
              <p style="margin-bottom:0;">Default is <strong>True</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e161 ">
              <p style="margin-bottom:0;">
                <code>term</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e167 ">
              <p>Optional</p>
              <p dir="ltr">Term of the insurance policy.</p>
              <p style="margin-bottom:0;" dir="ltr">Default is <strong>Annual.</strong></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e161 ">
              <p style="margin-bottom:0;">
                <code>ratingDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e167 ">
              <p>Optional</p>
              <p style="margin-bottom:0;" dir="ltr">The rating date that was used to price the input JSON.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e161 ">
              <p style="margin-bottom:0;">
                <code>additionalFields</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e167 ">
              <p>Optional</p>
              <p style="margin-bottom:0;" dir="ltr">A JSON structure that maps policy product codes to policy fields and
                their respective values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e161 ">
              <p style="margin-bottom:0;">
                <code>refPolicyNumToPopulate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e167 ">
              <p>Optional</p>
              <p dir="ltr"> A Boolean flag to indicate if the reference policy number must be
                generated. This option is required when a reference policy number field is added
                to the <code>additionalFields</code> JSON structure.</p>
              <p style="margin-bottom:0;" dir="ltr">Default is <strong>True</strong>.</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d419148e457">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d419148e463">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e457 ">
              <p style="margin-bottom:0;">
                <code>jobId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d419148e463 ">The ID of the asynchronous batch job.</td>

          </tr>
        </tbody>
      </table>

## Output JSON

Here's the sample output JSON:

`{  "jobId": "7073t0000BNGivxAQD" }`