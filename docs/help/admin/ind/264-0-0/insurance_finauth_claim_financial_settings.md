---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b0a8e46cc268789e6a2dac15a6b2b6fa84c2d846cd8b419c18ed11d1700b9c6
title: Configure Claim Financial Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_finauth_claim_financial_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_finauth_claim_financial_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 188d6571ea3560aa4c0ba18edc0068a140a13f1e5c637177043f847b37540cfd
description: Services use Claim Financial Settings to identify which records require financial authorization. Configure them to use Pending Authority, Authority Approved, and Authority Denied status values.
products:
  - Insurance
release: "264"
---
# Configure Claim Financial Settings

Services use Claim Financial Settings to identify which records require financial authorization. Configure them to use **Pending Authority**, **Authority Approved**, and **Authority Denied** status values.

1. From Setup, in the Quick Find box, enter Claim Financial Settings, and then select **Claim Financial Settings**.
2. Click **New Claim Financial Settings**.
3. Enter status values used to indicate the financial authority status of claim coverages, claim coverage payment details, and claims.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182543e75">
                  <p style="margin-bottom:0;">Setting</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182543e81">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182543e75 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Claim Coverage Pending Authority Status</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d182543e81 ">
                  <p>Status of a claim coverage amount that's pending approval. <kbd>Pending Authority</kbd>. </p>
                  <p style="margin-bottom:0;">When processing an approval request for a coverage amount, <code>InsClaimItemService: claimCoverageValuation</code> evaluates claim coverage records with this status.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182543e75 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Claim Coverage Payment Detail Pending Authority Status</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d182543e81 ">
                  <p>Status of a claim coverage payment detail amount that's pending approval. <kbd>Pending Authority</kbd>. </p>
                  <p style="margin-bottom:0;">When processing an approval request, <code>InsClaimItemService: claimCoverageValuation</code> evaluates claim coverage payment detail records with this status.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d182543e75 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Claim Pending Authority Status</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d182543e81 ">
                  <p style="margin-bottom:0;">Status of a claim amount that requires approval. <kbd>Pending Authority,Authority Denied,Authority Approved</kbd>.</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Click **Save**.
    
    ![Claim Financial Settings for Pending Authority Statuses](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claimfinsetting_pendingauthstatus.png)