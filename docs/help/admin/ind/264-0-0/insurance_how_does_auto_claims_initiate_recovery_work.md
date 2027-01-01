---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cace310e492d28603b998d32190cf1bbb96966a0c3107820f5753254fe6245f4
title: How Does Auto Claims Initiate Recovery Work
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_how_does_auto_claims_initiate_recovery_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_how_does_auto_claims_initiate_recovery_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d38fddcd2faf633402e4c38d125696ddff3f7768051ccff80fd1cbc74f24837
description: "The claim recovery workflow is built using the ClaimRecovery OmniScript. You can find this OmniScript in OmniStudio OmniScripts under:"
products:
  - Insurance
release: "264"
---
# How Does Auto Claims Initiate Recovery Work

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d238856e54">
            <p style="margin-bottom:0;">Component Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d238856e60">
            <p style="margin-bottom:0;">Component Type</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d238856e66">
            <p style="margin-bottom:0;">What It Does</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d238856e72">
            <p style="margin-bottom:0;">What It Calls</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e54 ">
            <p style="margin-bottom:0;">getClaimId</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e60 ">
            <p style="margin-bottom:0;">DataRaptor Extract Action</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e66 ">
            <p style="margin-bottom:0;">It extracts details of the claim payment.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e72 ">
            <p style="margin-bottom:0;">ins_ClaimDataRecoveryExtract</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e54 ">
            <p style="margin-bottom:0;">SelectionBlock</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e60 ">
            <p style="margin-bottom:0;">Step</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e66 ">
            <p style="margin-bottom:0;">Displays the screen to select coverage items to initiate
              recovery.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e72 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e54 ">
            <p style="margin-bottom:0;">getRecoveryData</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e60 ">
            <p style="margin-bottom:0;">DataRaptor Transform Action</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e66 ">
            <p style="margin-bottom:0;">Transforms the claim data into a more suitable format.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e72 ">
            <p style="margin-bottom:0;">insTransformRecoveryData</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e54 ">
            <p style="margin-bottom:0;">RecoveryData</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e60 ">
            <p style="margin-bottom:0;">Step</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e66 ">
            <p style="margin-bottom:0;" id="insurance_how_does_auto_claims_initiate_recovery_work__uuid-6e22a47f-7a1b-2cb0-81ae-92817bf5f27b_para-idm2663294988753456"><a name="insurance_how_does_auto_claims_initiate_recovery_work__uuid-6e22a47f-7a1b-2cb0-81ae-92817bf5f27b_para-idm2663294988753456"><!-- --></a>Displays the screen to enter recovery details.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e72 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e54 ">
            <p style="margin-bottom:0;">AccountProcessing</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e60 ">
            <p style="margin-bottom:0;">Integration Procedure</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e66 ">
            <p style="margin-bottom:0;">Gets payment details, creates a new account (if required), and
              transforms the data into a condensed format.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e72 ">
            <p style="margin-bottom:0;">ins_AccountProcessing</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e54 ">
            <p style="margin-bottom:0;">StepConfirmation</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e60 ">
            <p style="margin-bottom:0;">Step</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e66 ">
            <p style="margin-bottom:0;">Displays the confirmation screen with the details of the recovery
              record initiated.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d238856e72 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
      </tbody>
    </table>