---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b4e5f223edeca24ac0075baaa040984649ba77c8844ef5e1d00067ee16b822f
title: Check Financial Authority in Claim Payment Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_finauth_claiminitiatepaymentip.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_finauth_claiminitiatepaymentip.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0841bdb743996546431ac20c6721046fa4f3f99f42ca305a923c3026af11d04b
description: "As part of your financial authorization workflow, configure the Integration Procedure that's specified for the ClaimInitiatePaymentIP Insurance Configuration Setup custom setting. This is the same Integration Procedure that's kicked off by InsClaimItemService: invokeInitiatePaymentIP."
products:
  - Insurance
release: "264"
---
# Check Financial Authority in Claim Payment Processes

As part of your financial authorization workflow, configure the Integration Procedure that's specified for the **ClaimInitiatePaymentIP** Insurance Configuration Setup custom setting. This is the same Integration Procedure that's kicked off by `InsClaimItemService: invokeInitiatePaymentIP`.

![Insurance Configuration Setup custom setting list with ClaimInitiatePaymentIP highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/customsetting_insconfigsettings.png)

1. Add a new Remote Action called FinancialAuthorityCheck or something similar.
    
    Have it call `InsClaimItemService: claimCoverageValuation` to verify a user's financial authority.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d252946e72">
                  <p style="margin-bottom:0;">Remote Class</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d252946e78">
                  <p style="margin-bottom:0;">Remote Method</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Remote Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d252946e72 ">
                  <p style="margin-bottom:0;">
                    <kbd>InsClaimItemService</kbd>
                  </p>
                </td>

                <td data-label="Remote Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d252946e78 ">
                  <p style="margin-bottom:0;">
                    <kbd>claimCoverageValuation</kbd>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
    
    Add remote options to set the Status of claims, claim coverages, and payment details to **Pending Authority** if a user doesn't have the authority to pay or approve an amount. Add another remote option to tell the service to skip the user financial authority evaluation for claim coverage payment detail records with a Status of **Authority Approved**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d252946e133">
                  <p style="margin-bottom:0;">Key</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d252946e139">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d252946e133 ">
                  <p style="margin-bottom:0;">
                    <kbd>AuthorityFailClaimStatus</kbd>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d252946e139 ">
                  <p style="margin-bottom:0;">
                    <kbd>Pending Authority</kbd>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d252946e133 ">
                  <p style="margin-bottom:0;">
                    <kbd>AuthorityFailClaimCoverageStatus</kbd>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d252946e139 ">
                  <p style="margin-bottom:0;">
                    <kbd>Pending Authority</kbd>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d252946e133 ">
                  <p style="margin-bottom:0;">
                    <kbd>AuthorityFailClaimCoveragePaymentDetailStatus</kbd>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d252946e139 ">
                  <p style="margin-bottom:0;">
                    <kbd>Pending Authority</kbd>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d252946e133 ">
                  <p style="margin-bottom:0;">
                    <kbd>ClaimCovPaymentDetailStatusBypassFinancialAuthorityValuation</kbd>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d252946e139 ">
                  <p style="margin-bottom:0;">
                    <kbd> Authority Approved</kbd>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
    
    ![FinancialAuthorityCheck Remote Action properties in Integration Procedure Designer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/ip_finauthcheck.png)
2. Check the **CreatePayments** Remote Action, which calls `InsClaimItemService: createPayments` to create payments. Make sure the financial authority check comes _before_ the **CreatePayments** action. This way `InsClaimItemService: createPayments` doesn't run unless the financial authority check passes.
    
    ![CreatePayments Remote Action properties in Integration Procedure Designer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/ip_createpaymts.png)