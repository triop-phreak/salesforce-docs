---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cc0f8d3df59a3a5596e83688f3084415406bfaf4ffd27c91a708c47ccc727fd
title: Building Blocks of Your Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_finauth_building_blocks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_finauth_building_blocks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14ca43830a492261eed19c9854050cd7bc429e976e2a8802bf6135bab975b885
description: Pre-configured tools in Insurance give you a head start on a financial authorization workflow. These tools drive records through the financial authorization workflow by evaluating whether users have the authority to pay or approve amounts. Based on the results of this evaluation, the tools update status values in claims, claim coverages, and claim coverage payment details.
products:
  - Insurance
release: "264"
---
# Building Blocks of Your Workflow

Pre-configured tools in Insurance give you a head start on a financial authorization workflow. These tools drive records through the financial authorization workflow by evaluating whether users have the authority to pay or approve amounts. Based on the results of this evaluation, the tools update status values in claims, claim coverages, and claim coverage payment details.

![Diagram that shows financial authority processes that run when a user clicks Pay](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/ufa_diagram_circle.png)

Pre-configured tools are the building blocks of your workflow. They're configured to use **Pending Authority**, **Authority Approved**, and **Authority Denied** status values by default. If you decide to use different status values, make sure you reconfigure each building block.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27612e57">
            <p style="margin-bottom:0;">Workflow Building Block</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27612e63">
            <p style="margin-bottom:0;">Default Status Values</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Workflow Building Block" class="slds-cell-wrap" style="vertical-align:top;" headers="d27612e57 ">
            <p style="margin-bottom:0;">
              <code>InsClaimItemService: claimCoverageValuation</code>
            </p>
          </td>

          <td data-label="Default Status Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27612e63 ">
            <p><code>InsClaimItemService: claimCoverageValuation</code> verifies that users have the authority to pay or approve amounts in different types of financial activities.</p>
            <p>As part of your setup, you add a Remote Action to the Integration Procedure that's specified for <strong class="uicontrol">ClaimInitiatePaymentIP</strong> in the <strong class="uicontrol">Insurance Configuration Setup</strong> custom setting. Configure this remote action to call <code>InsClaimItemService: claimCoverageValuation</code>. Add remote options to set the status of the claim, claim coverage, or claim coverage payment detail if a user doesn't have the authority to pay or approve the requested amount.</p>
            <ul>
              <li>
                <p><strong class="uicontrol">AuthorityFailClaimStatus</strong>: <kbd>Pending Authority</kbd></p>
              </li>

              <li>
                <p><strong class="uicontrol">AuthorityFailClaimCoverageStatus</strong>: <kbd>Pending Authority</kbd></p>
              </li>

              <li>
                <p><strong class="uicontrol">AuthorityFailClaimCoveragePaymentDetailStatus</strong>: <kbd>Pending Authority</kbd></p>
              </li>

            </ul>
            <p>Add another remote option to skip the claim coverage payment detail valuation if a record's status indicates that it's already been through the approval process.</p>
            <ul>
              <li>
                <p><strong class="uicontrol">ClaimCovPaymentDetailStatusBypassFinancialAuthorityValuation</strong>: <kbd>Authority Approved</kbd></p>
              </li>

            </ul>
            <p style="margin-bottom:0;">When users click <strong class="uicontrol">Pay</strong> on a loss or expense, <code>InsClaimItemService: invokeInitiatePaymentIP</code> calls the Integration Procedure that's specified for <strong class="uicontrol">ClaimInitiatePaymentIP</strong>. By configuring the Integration Procedure with the claim coverage valuation service, you make a check of financial authority a standard part of your claim payment process.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Workflow Building Block" class="slds-cell-wrap" style="vertical-align:top;" headers="d27612e57 ">
            <p style="margin-bottom:0;">Claim Financial Settings</p>
          </td>

          <td data-label="Default Status Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27612e63 ">
            <p>Claim Financial Settings specify statuses of records that are pending or require approval.</p>
            <p>These setting values must match the ones used for <code>InsClaimItemService: claimCoverageValuation</code> remote options in the Integration Procedure that's specified for ClaimInitiatePaymentIP. </p>
            <ul>
              <li>
                <p>Claim Coverage Pending Authority Status = <kbd>Pending Authority</kbd> </p>
              </li>

              <li>
                <p>Claim Coverage Payment Detail Pending Authority Status = <kbd>Pending Authority</kbd> </p>
              </li>

              <li>
                <p>Claim Pending Authority Status = <kbd>Pending Authority,Authority Denied,Authority Approved</kbd> </p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Workflow Building Block" class="slds-cell-wrap" style="vertical-align:top;" headers="d27612e57 ">
            <p style="margin-bottom:0;">Post-Approve Flow</p>
          </td>

          <td data-label="Default Status Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27612e63 ">
            <p>As part of your setup, you configure a flow that takes required actions when an approver approves a user's financial authorization request.</p>
            <p>The Start element specifies that the flow is triggered when a Claim has a given financial authority status.</p>
            <ul>
              <li>
                <p>FinancialAuthorityStatus = <strong class="uicontrol">Authority Approved</strong> </p>
              </li>

            </ul>
            <p>The Get Record element of this flow gets records with a given status.</p>
            <ul>
              <li>
                <p>ClaimCoverageSourceStatus = <strong class="uicontrol">Pending Authority</strong> </p>
              </li>

              <li>
                <p>ClaimCovPaymentDetailSourceStatus = <strong class="uicontrol">Pending Authority</strong> </p>
              </li>

            </ul>
            <p>The Update Record element updates status values.</p>
            <ul>
              <li>
                <p>ClaimCoverageTargetStatus = <strong class="uicontrol">Open</strong> </p>
              </li>

              <li>
                <p>ClaimCovPaymentDetailTargetStatus = <strong class="uicontrol">Authority Approved</strong> </p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Workflow Building Block" class="slds-cell-wrap" style="vertical-align:top;" headers="d27612e57 ">
            <p style="margin-bottom:0;">Post-Reject Flow</p>
          </td>

          <td data-label="Default Status Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d27612e63 ">
            <p>You also configure a flow that takes required actions when an approver rejects a user's financial authorization request.</p>
            <p>The Start element specifies that the flow is triggered when a Claim has a given financial authority status.</p>
            <ul>
              <li>
                <p>FinancialAuthorityStatus = <strong class="uicontrol">Authority Denied</strong> </p>
              </li>

            </ul>
            <p>The Get Record element of this flow gets records with a given status.</p>
            <ul>
              <li>
                <p>ClaimCoverageSourceStatus = <strong class="uicontrol">Pending Authority</strong> </p>
              </li>

              <li>
                <p>ClaimCovPaymentDetailSourceStatus = <strong class="uicontrol">Pending Authority</strong> </p>
              </li>

            </ul>
            <p>The Update Record element updates status values.</p>
            <ul>
              <li>
                <p>ClaimCoverageTargetStatus = <strong class="uicontrol">Open</strong> </p>
              </li>

              <li>
                <p>ClaimCovPaymentDetailTargetStatus = <strong class="uicontrol">Authority Denied</strong> </p>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>