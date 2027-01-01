---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e31e2189b0a975cebe3b0b8965dc8efa4ede759e5d13abc8db73f6bfbafedd4e
title: InsClaimService:createUpdateClaimRecoveries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimrecoveryservice__createupdateclaimrecoveries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimrecoveryservice__createupdateclaimrecoveries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a869c0e75799bf9210c55c233709e4796608123ef22d58fe4e865dcdaf34893
description: Use this service to create or update records that represent a recovery of funds on an insurance claim.
products:
  - Insurance
release: "264"
---
# InsClaimService:createUpdateClaimRecoveries

Use this service to create or update records that represent a recovery of funds on an insurance claim.

Class: `InsClaimService`

Method: `createUpdateClaimRecoveries`

Works with: Salesforce FSC ClaimRecovery object

## How It Works

The service:

1. Gets a pre-transformed JSON called by the `inputKey`.
2. Creates a Claim Recovery object if a `claimId` is passed in, or updates a Claim Recovery object if a `recoveryId` is passed in.
3. Returns a count of records processed (`totalProcessedClaimRecoveries`), a count of records created or updated (`totalClaimRecoveries`), errors, and a node with claim recovery fields and values.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89440e102">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89440e108">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e102 ">
              <p style="margin-bottom:0;">
                <code>inputKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e108 ">
              <p>Required</p>
              <p style="margin-bottom:0;">The name of the node to pass as input JSON, for example <code>claimRecoveries</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e102 ">
              <p style="margin-bottom:0;">
                <code>accountId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e108 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The account related to the claim.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e102 ">
              <p style="margin-bottom:0;">
                <code>claimCoverageId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e108 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The claim coverage associated with the claim recovery. Must be a valid value for the given <code>claimId</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e102 ">
              <p style="margin-bottom:0;">
                <code>claimId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e108 ">
              <p>Required to create a Claim Recovery record, optional to update a Claim Recovery record.</p>
              <p style="margin-bottom:0;">The claim associated with the claim recovery. Must match the <code>claimId</code> related to the given <code>recoveryId</code>, if <code>recoveryId</code> is included.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e102 ">
              <p style="margin-bottom:0;">
                <code>currencyIsoCode</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e108 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">If your organization uses multiple currencies, the currency of the claim. recoveryId: Required to update a Claim Recovery record. The ID of the Claim Recovery record.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e102 ">
              <p style="margin-bottom:0;">
                <code>estimatedRecoveryAmount</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e108 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The estimated amount the insurance carrier identified to pursue for the claim recovery.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e102 ">
              <p style="margin-bottom:0;">
                <code>name</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e108 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The name of the Claim Recovery record.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e102 ">
              <p style="margin-bottom:0;">
                <code>recoveredOnDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e108 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The timestamp the amount was recovered. For multicurrency scenarios, the recovery date is used to retrieve currency conversion rates.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e102 ">
              <p style="margin-bottom:0;">
                <code>recoveryFromAccountId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e108 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The account that the claim is recovered from.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e102 ">
              <p style="margin-bottom:0;">
                <code>recoveryId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e108 ">
              <p>Required to update a Claim Recovery record.</p>
              <p style="margin-bottom:0;">The Claim Recovery record.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e102 ">
              <p style="margin-bottom:0;">
                <code>recoveryType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e108 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Type of claim recovery. Possible values include: Salvage, Subrogation.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e102 ">
              <p style="margin-bottom:0;">
                <code>status</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e108 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Status of the claim recovery. Possible values include: Accepted Recovery, Accepted with Additional Pursuit, Additional Recovery Pursued, Disputed Recovery, Estimated, Partially Recovered, Pursued, Recovery Canceled, Recovery Written Off, Referred to Other Department.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e102 ">
              <p style="margin-bottom:0;">
                <code>additionalFields</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89440e108 ">
              <p>Required when pursuing additional recovery.</p>
              <p style="margin-bottom:0;">The key-value pairs for new Claim Recovery records created in update scenarios.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON and Output JSON

Review examples of input JSON and output JSON for `InsClaimService: createUpdateClaimRecoveries`.

- **[Input JSON and Output JSON for Creating Claim Recovery Records](https://help.salesforce.com/s/articleView?id=ind.insurance_input_json_and_output_json_for_creating_claim_recovery_records.htm&release=264.0.0&type=5)**  
    Use `InsClaimService:createUpdateClaimRecoveries` to create claim recovery records when claims agents pursue recovery amounts.
- **[Input JSON and Output JSON for Updating Claim Recovery Records](https://help.salesforce.com/s/articleView?id=ind.insurance_input_json_and_output_json_for_updating_claim_recovery_records.htm&release=264.0.0&type=5)**  
    Use `InsClaimService:createUpdateClaimRecoveries` to update claim recovery records when claims agents either accept recovery amounts, or accept recovery amounts and seek additional recovery.
- **[Input JSON and Output JSON for Claim Recovery with Multiple Currencies](https://help.salesforce.com/s/articleView?id=ind.insurance_input_json_and_output_json_for_claim_recovery_with_multiple_currencies.htm&release=264.0.0&type=5)**  
    Use `InsClaimService:createUpdateClaimRecoveries` to track claim recovery in organizations that use multiple currencies.
- **[Input JSON and Output JSON for Pursuing Additional Recovery](https://help.salesforce.com/s/articleView?id=ind.insurance_input_json_and_output_json_for_pursuing_additional_recovery.htm&release=264.0.0&type=5)**  
    Use `InsClaimService:createUpdateClaimRecoveries` to update and add claim recovery records when claims agents pursue additional recovery.