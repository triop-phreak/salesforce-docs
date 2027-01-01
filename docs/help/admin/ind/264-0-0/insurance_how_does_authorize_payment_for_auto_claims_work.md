---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a41d8957394d77df04b3398790c44fa2e36e7bc7e660b97ad34ccec36af4c2ca
title: How Does Authorize Payment for Auto Claims Work
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_how_does_authorize_payment_for_auto_claims_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_how_does_authorize_payment_for_auto_claims_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34ec3d10cfab195325628818ff78a6b637ae935f4d3948faaa91642048e0a727
description: "The claim recovery workflow runs using the claim covergae Integration Procedure. You can find this Integration Procedure in OmniStudio Integration Procedure under:"
products:
  - Insurance
release: "264"
---
# How Does Authorize Payment for Auto Claims Work

The claim recovery workflow runs using the claim covergae Integration Procedure. You can find this Integration Procedure in OmniStudio Integration Procedure under:

- Type/Subtype: ins/ClaimCoverage
- OmniScript Name: claim coverage

Here's a look at each component in the Integration Procedure:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d223644e54">
            <p style="margin-bottom:0;">Component Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d223644e60">
            <p style="margin-bottom:0;">Component Type</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d223644e66">
            <p style="margin-bottom:0;">What It Does</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d223644e72">
            <p style="margin-bottom:0;">What It Calls</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e54 ">
            <p style="margin-bottom:0;">CalimCoveragePaymentDetails</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e60 ">
            <p style="margin-bottom:0;">Loop Block</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e66 ">
            <p style="margin-bottom:0;">It extracts details of the claim coverages.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e72 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e54 ">
            <p style="margin-bottom:0;">setTypeList</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e60 ">
            <p style="margin-bottom:0;">Set Values</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e66 ">
            <p style="margin-bottom:0;">Sets values for the Expense list, Loss list, and Status Authority
              Approved list.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e72 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e54 ">
            <p style="margin-bottom:0;">SetVariables</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e60 ">
            <p style="margin-bottom:0;">Set Values</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e66 ">
            <p style="margin-bottom:0;">Sets values for the variables ApprovalProcessComplete,
              AuthorityEvaluationType, uniqueClaimCoverageIds. </p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e72 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e54 ">
            <p style="margin-bottom:0;">distinctCoverageList</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e60 ">
            <p style="margin-bottom:0;">List Action</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e66 ">
            <p style="margin-bottom:0;" id="insurance_how_does_authorize_payment_for_auto_claims_work__uuid-e9ab599a-2c4a-2152-93b4-f039563f3adc_para-idm2663294987784262"><a name="insurance_how_does_authorize_payment_for_auto_claims_work__uuid-e9ab599a-2c4a-2152-93b4-f039563f3adc_para-idm2663294987784262"><!-- --></a>Merges lists to create a distinct coverage list.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e72 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e54 ">
            <p style="margin-bottom:0;">ApprovalProcessCompleteIP</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e60 ">
            <p style="margin-bottom:0;">Integration Procedure</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e66 ">
            <p style="margin-bottom:0;">Based on user information, it retrieves authority level and sets the
              limit of the amount that they user can approve. It then sends out the
              email to the approver. It also verifies the response by the approver and
              then updates the status of the claim item.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e72 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e54 ">
            <p style="margin-bottom:0;">ApprovalProcessCompleteAction</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e60 ">
            <p style="margin-bottom:0;">Remote Action</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e66 ">
            <p style="margin-bottom:0;">Uses the createPayments to create a payment record for the
              item.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d223644e72 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
      </tbody>
    </table>