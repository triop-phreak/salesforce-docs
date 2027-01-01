---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41b4b052217597661b8d899cedc8fa25637f3fb003f70766ac14fb796930e6e9
title: InsQuoteService:createEndorsementQuote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquoteservice_createendorsementquote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice_createendorsementquote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 800ec8a5621c407501bc8ddc6b67262b461085a9f39511c7ed9783628993d0fd
description: Use this service to create an endorsement quote with quote line items for single-root and multi-root policies.
products:
  - Insurance
release: "264"
---
# InsQuoteService:createEndorsementQuote

Use this service to create an endorsement quote with quote line items for single-root and multi-root policies.

Class: `InsQuoteService`

Method: `createEndorsementQuote`

## How It Works

The service takes the `policyId` and `effectiveDate` as the input parameters to create an endorsement quote and quote line items.

To create a single-root quote, the service:

1. Creates only one root quote line item.
2. Transforms the InsurancePolicyCoverages, InsurancePolicyAssets, and InsurancePolicyParticipants records to create quote line items and establishes relationships between them.
3. Transforms the InsurancePolicySurcharge records to create `QuotePricingAdjustment__c` records
    
    .
4. Returns a `quoteId` in the output JSON.

To create a multi-root quote, the service:

1. Creates multiple root quote line items corresponding to the number of child policies.
2. Transforms the InsurancePolicyCoverages, InsurancePolicyAssets, and InsurancePolicyParticipants records to create quote line items and establishes relationships between them for each child policy.
3. Transforms the InsurancePolicySurcharge records to create `QuotePricingAdjustment__c` records.
4. Returns a `quoteId` in the output JSON.

## Inputs

You must pass these inputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d237562e149">
              <p style="margin-bottom:0;">INPUT</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d237562e155">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="INPUT" class="slds-cell-wrap" style="vertical-align:top;" headers="d237562e149 ">
              <p style="margin-bottom:0;">
                <code>policyId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d237562e155 ">
              <p>Required</p>
              <p style="margin-bottom:0;">The ID of the latest parent policy version from which the endorsement quote is to
                be created.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="INPUT" class="slds-cell-wrap" style="vertical-align:top;" headers="d237562e149 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d237562e155 ">
              <p>Required</p>
              <p style="margin-bottom:0;">The effective date of the quote.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="INPUT" class="slds-cell-wrap" style="vertical-align:top;" headers="d237562e149 ">
              <p style="margin-bottom:0;">
                <code>name</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d237562e155 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">The name of the quote to be created.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="INPUT" class="slds-cell-wrap" style="vertical-align:top;" headers="d237562e149 ">
              <p style="margin-bottom:0;">
                <code>options</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d237562e155 ">
              <p>Optional</p>
              <p style="margin-bottom:0;" dir="ltr">A JSON structure that specifies options to execute rules.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d237562e264">
              <p style="margin-bottom:0;">INPUT</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d237562e270">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="INPUT" class="slds-cell-wrap" style="vertical-align:top;" headers="d237562e264 ">
              <p style="margin-bottom:0;">
                <code>policyId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d237562e270 ">
              <p>Required</p>
              <p style="margin-bottom:0;">The ID of the latest parent policy version from which the endorsement quote is to
                be created.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="INPUT" class="slds-cell-wrap" style="vertical-align:top;" headers="d237562e264 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d237562e270 ">
              <p>Required</p>
              <p style="margin-bottom:0;">The effective date of the quote.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="INPUT" class="slds-cell-wrap" style="vertical-align:top;" headers="d237562e264 ">
              <p style="margin-bottom:0;">
                <code>name</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d237562e270 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">The name of the quote to be created.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="INPUT" class="slds-cell-wrap" style="vertical-align:top;" headers="d237562e264 ">
              <p style="margin-bottom:0;">
                <code>remoteOptions</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d237562e270 ">
              <p>Optional</p>
              <p dir="ltr">A JSON structure that specifies options to execute rules.</p><a name="insurance_insquoteservice_createendorsementquote__ul_qxh_vnv_tdc"><!-- --></a>
              <ul id="insurance_insquoteservice_createendorsementquote__ul_qxh_vnv_tdc">
                <li>
                  <p><code>unEligibilityRequiredDefaultSelectedRules</code>—Specifies
                    whether to execute the eligibility and default selected rules.</p>
                  <p>Default
                    is <strong class="uicontrol">False</strong>.</p>
                </li>

                <li>
                  <p><code>runRelationshipRules</code>—Specifies whether to execute
                    relationship rules.</p>
                  <p>Default is <strong class="uicontrol">False</strong>.</p>
                </li>

                <li>
                  <p><code>runSelectedValidationRules </code>—Specifies whether to execute
                    selected validation rules.</p>
                  <p>Default is
                    <strong class="uicontrol">False</strong>.
                  </p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's a sample of the input JSON.

`{    "policyId": "0YT5w000000Y8MNGA0",    "effectiveDate":"2024-04-04",    "Name":"Endorse-Quote",    "remoteOptions": {       "runEligibilityRequiredDefaultSelectedRules": false,         "runRelationshipRules": false,         "runSelectedValidationRules": false     } }`     

## Output

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d237562e443">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d237562e449">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d237562e443 ">
              <p style="margin-bottom:0;">
                <code>Id</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d237562e449 ">The ID of the endorsement quote created.</td>

          </tr>
        </tbody>
      </table>

## Output JSON

Here's the sample output JSON:

`{   "Id":"0Q04x0000077hZFCAY" }`