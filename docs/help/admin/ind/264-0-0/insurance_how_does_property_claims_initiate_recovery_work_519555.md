---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a06e68240cd5bc17bf38f8a70121456ece3ea70bbd6f1e72e8aa061c0be8d2e6
title: How Does Property Claims Initiate Recovery Work
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_how_does_property_claims_initiate_recovery_work_519555.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_how_does_property_claims_initiate_recovery_work_519555.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e314b741b3da4e6301108b17683055fb95ff8737bd52aac7fa2d4ed1df9d08ad
description: "The claim recovery workflow is built using the ClaimRecovery OmniScript. You can find this OmniScript in OmniStudio OmniScripts under:"
products:
  - Insurance
release: "264"
---
# How Does Property Claims Initiate Recovery Work

The claim recovery workflow is built using the ClaimRecovery OmniScript. You can find this OmniScript in OmniStudio OmniScripts under:

- Type/Subtype: ins/ClaimRecovery
- OmniScript Name: ClaimRecovery

Here's a look at each component in the OmniScript:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149100e59">
              <p style="margin-bottom:0;">Component Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149100e65">
              <p style="margin-bottom:0;">Component Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149100e71">
              <p style="margin-bottom:0;">What It Does</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149100e77">
              <p style="margin-bottom:0;">What It Calls</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e59 ">
              <p style="margin-bottom:0;">getClaimId</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e65 ">
              <p style="margin-bottom:0;">DataRaptor Extract Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e71 ">
              <p style="margin-bottom:0;">It extracts details of the claim payment.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e77 ">
              <p style="margin-bottom:0;">ins_ClaimDataRecoveryExtract</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e59 ">
              <p style="margin-bottom:0;">SelectionBlock</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e65 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e71 ">
              <p style="margin-bottom:0;">Displays the screen to select coverage items to initiate
                recovery.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e77 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e59 ">
              <p style="margin-bottom:0;">getRecoveryData</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e65 ">
              <p style="margin-bottom:0;">DataRaptor Transform Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e71 ">
              <p style="margin-bottom:0;">Transforms the claim data into a more suitable format.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e77 ">
              <p style="margin-bottom:0;">insTransformRecoveryData</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e59 ">
              <p style="margin-bottom:0;">RecoveryData</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e65 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e71 ">
              <p style="margin-bottom:0;" id="insurance_how_does_property_claims_initiate_recovery_work_519555__uuid-6e22a47f-7a1b-2cb0-81ae-92817bf5f27b_para-idm2663294988753456"><a name="insurance_how_does_property_claims_initiate_recovery_work_519555__uuid-6e22a47f-7a1b-2cb0-81ae-92817bf5f27b_para-idm2663294988753456"><!-- --></a>Displays the screen to enter recovery details.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e77 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e59 ">
              <p style="margin-bottom:0;">AccountProcessing</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e65 ">
              <p style="margin-bottom:0;">Integration Procedure</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e71 ">
              <p style="margin-bottom:0;">Gets payment details, creates a new account (if required), and
                transforms the data into a condensed format.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e77 ">
              <p style="margin-bottom:0;">ins_AccountProcessing</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e59 ">
              <p style="margin-bottom:0;">StepConfirmation</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e65 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e71 ">
              <p style="margin-bottom:0;">Displays the confirmation screen with the details of the recovery
                record initiated.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d149100e77 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Navigate to the **Financials** tab of the claim record.
2. Click **Initiate Recovery**.
3. Select the coverages to initiate recovery and click **Next**.
4. Select the coverage to add recovery details.
5. Enter the details and click **Save**. When you're done, click **Next**.
6. That's it! The recovery is initiated and you see a confirmation.
7. Now navigate to the **Related** tab on the claim record and scroll down to **Claim Recoveries**.
8. Open the claim recovery record you just created and click the pencil icon in the **Recovered Amount** field.
9. Enter the recovered amount and click **Save**.
10. If the recovered amount is equal to the estimated amount, the Status changes to **Accepted Recovery**.