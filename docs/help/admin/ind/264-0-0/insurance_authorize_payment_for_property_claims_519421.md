---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00426b6ba95e8982ed958b0701ecaa98a29799a2f514457c309287f81007e6cb
title: Authorize Payment for Property Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_authorize_payment_for_property_claims_519421.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_authorize_payment_for_property_claims_519421.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41f312b4c340c7cdf8fccb13451a28b73c3cb41893e8479f403e30a40c8379b1
description: Claim approvers, claim handlers, and claim adjusters are all assigned a maximum limit that they can authorize a claim payment for. If the claim amount is over the authorized limit for a particular role, the claim needs to be approved by a claim manager before it can be paid.
products:
  - Insurance
release: "264"
---
# Authorize Payment for Property Claims

Claim approvers, claim handlers, and claim adjusters are all assigned a maximum limit that they can authorize a claim payment for. If the claim amount is over the authorized limit for a particular role, the claim needs to be approved by a claim manager before it can be paid.

The claim recovery workflow runs using the claim coverage Integration Procedure. You can find this Integration Procedure in OmniStudio Integration Procedures under:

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82721e62">
              <p style="margin-bottom:0;">Component Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82721e68">
              <p style="margin-bottom:0;">Component Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82721e74">
              <p style="margin-bottom:0;">What It Does</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82721e80">
              <p style="margin-bottom:0;">What It Calls</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e62 ">
              <p style="margin-bottom:0;">CalimCoveragePaymentDetails</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e68 ">
              <p style="margin-bottom:0;">Loop Block</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e74 ">
              <p style="margin-bottom:0;">It extracts details of the claim coverages.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e80 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e62 ">
              <p style="margin-bottom:0;">setTypeList</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e68 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e74 ">
              <p style="margin-bottom:0;">Sets values for the Expense list, Loss list, and Status Authority
                Approved list.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e80 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e62 ">
              <p style="margin-bottom:0;">SetVariables</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e68 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e74 ">
              <p style="margin-bottom:0;">Sets values for the variables ApprovalProcessComplete,
                AuthorityEvaluationType, uniqueClaimCoverageIds. </p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e80 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e62 ">
              <p style="margin-bottom:0;">distinctCoverageList</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e68 ">
              <p style="margin-bottom:0;">List Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e74 ">
              <p style="margin-bottom:0;" id="insurance_authorize_payment_for_property_claims_519421__uuid-e9ab599a-2c4a-2152-93b4-f039563f3adc_para-idm2663294987784262"><a name="insurance_authorize_payment_for_property_claims_519421__uuid-e9ab599a-2c4a-2152-93b4-f039563f3adc_para-idm2663294987784262"><!-- --></a>Merges lists to create a distinct coverage list.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e80 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e62 ">
              <p style="margin-bottom:0;">ApprovalProcessCompleteIP</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e68 ">
              <p style="margin-bottom:0;">Integration Procedure</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e74 ">
              <p style="margin-bottom:0;">Based on user information, it retrieves authority level and sets the
                limit of the amount that they user can approve. It then sends out the
                email to the approver. It also verifies the response by the approver and
                then updates the status of the claim item.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e80 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e62 ">
              <p style="margin-bottom:0;">ApprovalProcessCompleteAction</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e68 ">
              <p style="margin-bottom:0;">Remote Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e74 ">
              <p style="margin-bottom:0;">Uses the createPayments to create a payment record for the
                item.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d82721e80 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
        </tbody>
      </table>

A guided OmniScript flow simplifies this approval process.

1. Navigate to the **Financials** tab of the claim record.
2. You can now create either a new loss item or a new expense item. For this example, we're creating a new loss item. Click **New Loss Item**.
3. Select the coverages for the item.
4. Enter details for the coverage and click **Add**.
    
    The Adjusted Amount here is automatically calculated by the workflow.
5. To individually pay an item, click **Pay** on the loss item.
6. To pay multiple items at once, select them and choose Pay from the drop-down.
7. Any amount that exceeds the user's authority is sent for approval and the status is changed to Pending Authority.
8. The approver receives an email with a link to approve this claim item. They are navigated to a page that lets them approve, deny, or reassign the request.
9. After approval the status changes to Authority Approved. Now click **Pay**.
10. The status changes to paid.