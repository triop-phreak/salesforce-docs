---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b22079a73e23db328cfe414dbdff495641d727d09bf55ea4eedbeccbdad3d22
title: Visa Transaction Dispute Stages and Statuses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_tdm_visa_trxn_dspt_stages_statuses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_visa_trxn_dspt_stages_statuses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69f0f20874bbc7aa68be604020ccbbe63157af593fef4971e4921e1ab2945b43
description: To ensure visibility throughout the dispute resolution process, map the stages of a dispute to the specific statuses found in Transaction Dispute Management and Visa Resolve Online (VROL).
products:
  - Financial Services
release: "264"
---
# Visa Transaction Dispute Stages and Statuses

To ensure visibility throughout the dispute resolution process, map the stages of a dispute to the specific statuses found in Transaction Dispute Management and Visa Resolve Online (VROL).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note In the VROL system, actions taken by a merchant are recorded as acquirer actions, and actions taken by the cardholder's bank are recorded as issuer actions.

## Stages and Statuses in the Allocation Flow

This table shows the dispute stages and the specific statuses used to track a dispute in the allocation flow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The status Closed appears in multiple dispute stages, such as allocation, arbitration, and appeal. You only add this value to your dispute item status picklist one time. Salesforce applies this single status whenever a dispute reaches a final resolution point, regardless of the stage or the specific reason for closure described in the table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d226281e80">Dispute Stage</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d226281e83">Status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d226281e86">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Dispute Stage" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d226281e80 ">Dispute Submission</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Submitted</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">A service representative captures the dispute request in Salesforce and
              triggers the case creation process in Visa Resolve Online (VROL).</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Visa Case Created </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">VROL receives the data and opens a corresponding case.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Visa Dispute Created </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">VROL generates the specific dispute record within the created case.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Visa Dispute Submitted by Issuer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">The issuer formally submits the dispute record to VROL for an automated
              decision.</td>

          </tr>
          <tr class="">
            <td data-label="Dispute Stage" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d226281e80 ">Allocation</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Visa Dispute Request Accepted by Acquirer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">The acquirer receives notification from VROL regarding the dispute and the
              allocation liability outcome.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Visa Dispute Resolved by RDR</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">Visa's Rapid Dispute Resolution service resolves the dispute automatically
              before it proceeds further.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Closed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">VROL closes the case and assigns liability based on the automated
              decision.</td>

          </tr>
          <tr class="">
            <td data-label="Dispute Stage" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d226281e80 ">Pre-Arbitration</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Visa Pre-Arbitration Submitted by Acquirer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">The acquirer contests the decision by filing a pre-arbitration case with new
              evidence.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Visa Pre-Arbitration Recalled by Acquirer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">The acquirer withdraws the pre-arbitration challenge before the issuer
              responds.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Acquirer's Pre-Arbitration Rejected by Visa </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">Visa rejects the pre-arbitration filing on procedural grounds.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Visa Pre-Arbitration Accepted by Issuer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">The issuer reviews the acquirer's evidence and agrees, which reverses the
              allocation.</td>

          </tr>
          <tr class="">
            <td data-label="Dispute Stage" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d226281e80 ">Arbitration</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Visa Arbitration Submitted by Acquirer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">If pre-arbitration fails, the acquirer formally files for arbitration.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Visa Arbitration Withdrawn by Acquirer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">The acquirer withdraws the arbitration case.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Acquirer's Arbitration Rejected by Visa</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">Visa rejects the arbitration filing on procedural grounds.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Visa DRM Ruling Completed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">Visa's Dispute Resolution Management (DRM) committee reviews evidence and makes
              a binding decision.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Closed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">Visa closes the case based on the arbitration outcome.</td>

          </tr>
          <tr class="">
            <td data-label="Dispute Stage" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d226281e80 ">Appeal</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Visa Appeal Submitted by Acquirer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">The acquirer files an appeal of the arbitration ruling.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Visa Appeal Withdrawn by Acquirer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">The acquirer withdraws the appeal.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Acquirer's Appeal Rejected by Visa</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">Visa rejects the appeal filing due to a procedural error.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Visa DRM Ruling on Appeal Completed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">The DRM committee makes a final, binding decision on the appeal.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e83 ">Closed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e86 ">Visa closes the case permanently.</td>

          </tr>
        </tbody>
      </table>

## Stages and Statuses in the Collaboration Flow

This table shows the dispute stages and the specific statuses used to track a dispute in the allocation flow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The status Closed appears in multiple dispute stages, such as arbitration and appeal. You only add this value to your dispute item status picklist one time. Salesforce applies this single status whenever a dispute reaches a final resolution point, regardless of the stage or the specific reason for closure described in the table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d226281e326">Stage</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d226281e329">Status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d226281e332">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d226281e326 ">Dispute Submission</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Submitted</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">A service representative captures the dispute request in Salesforce and
              triggers the case creation process in Visa Resolve Online (VROL).</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Case Created </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">VROL receives the data and opens a corresponding case.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Dispute Created</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">VROL generates the specific dispute record within the created case.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Dispute Submitted by Issuer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The issuer formally submits the dispute record to the collaboration space in
              VROL.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Dispute Recalled by Issuer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The issuer withdraws the dispute before the collaboration period ends.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d226281e326 ">Dispute Response</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Dispute Response Submitted by Acquirer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The acquirer submits the merchant's response, either accepting the dispute or
              providing evidence to contest it.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Dispute Response Recalled by Acquirer </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The acquirer withdraws their response.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Dispute Response Accepted by Issuer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The issuer accepts the merchant's evidence and drops the dispute.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Dispute Rejected</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The issuer rejects the merchant's evidence. This action triggers a formal
              chargeback.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d226281e326 ">Isuer Pre-Arbitration</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Pre-Arbitration Submitted by Issuer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The issuer initiates a pre-arbitration case to challenge the
              chargeback.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Pre-Arbitration Recalled by Issuer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 "> The issuer withdraws their pre-arbitration filing before the acquirer
              responds.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Issuer’s Pre-Arbitration Rejected by Visa</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">Visa rejects the pre-arbitration filing because of a procedural error.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Pre-Arbitration Accepted by Acquirer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The acquirer reviews the issuer’s evidence and accepts the chargeback. The case
              is closed. </td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d226281e326 ">Acquirer Pre-Arbitration</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Pre-Arbitration Submitted by Acquirer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The acquirer initiates a pre-arbitration case to challenge the chargeback.
            </td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Pre-Arbitration Recalled by Acquirer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The acquirer withdraws their pre-arbitration filing before the acquirer
              responds.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Acquirer’s Pre-Arbitration Rejected by Visa</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The pre-arbitration filing is rejected by Visa because of a procedural
              error.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Pre-Arbitration Accepted by Issuer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The issuer reviews the issuer’s' evidence and accepts the chargeback, which
              resolves the case. </td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d226281e326 ">Issuer Pre-Arbitration Response</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Pre-Arbitration Response Submitted by Issuer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The issuer submits their counter-evidence if they don’t accept the
              chargeback.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Pre-Arbitration Response Recalled by Issuer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The issuer withdraws their pre-arbitration response.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 "> Issuer's Pre-Arbitration Response Rejected by Visa</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The pre-arbitration response is rejected by Visa because of a procedural
              error.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Pre-Arbitration Response Accepted by Acquirer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The acquirer accepts the pre-arbitration response. The case is closed.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d226281e326 ">Acquirer Pre-Arbitration Response</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Pre-Arbitration Response Submitted by Acquirer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The acquirer submits their counter-evidence if they don’t accept the
              chargeback.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Pre-Arbitration Response Recalled by Acquirer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The acquirer withdraws their pre-arbitration response.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Acquirer's Pre-Arbitration Response Rejected by Visa</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">Visa rejects the pre-arbitration response because of a procedural
              error.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Pre-Arbitration Response Accepted by Issuer </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The issuer accepts the pre-arbitration response. The case is closed. </td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d226281e326 ">Issuer Arbitration</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Arbitration Submitted by Issuer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">If pre-arbitration fails, the issuer formally files for arbitration.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Arbitration Withdrawn by Issuer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The issuer withdraws the arbitration case before a decision is made.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Issuer’s Arbitration Rejected by Visa</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">Visa rejects the arbitration filing because of a procedural error.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa DRM Ruling Completed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">Visa's Dispute Resolution Management (DRM) committee reviews evidence and makes
              a binding decision.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Closed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">Visa closes the case based on the arbitration outcome.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d226281e326 ">Acquirer Arbitration</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Arbitration Submitted by Acquirer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">If pre-arbitration fails, the acquirer formally files for arbitration.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Arbitration Withdrawn by Acquirer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The acquirer withdraws the arbitration case before a decision is made.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Acquirer's Arbitration Rejected by Visa</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">Visa rejects the arbitration filing because of a procedural error.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa DRM Ruling Completed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">Visa's Dispute Resolution Management (DRM) committee reviews evidence and makes
              a binding decision.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Closed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The case is closed based on the arbitration outcome.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d226281e326 ">Issuer Appeal</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Appeal Submitted by Issuer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The issuer files an appeal of the arbitration ruling.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Appeal Withdrawn by Issuer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The issuer withdraws the appeal.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Issuer's Appeal Rejected by Visa</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">Visa rejects the appeal filing because of a procedural error.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa DRM Ruling on Appeal Completed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The DRM committee makes a final, binding decision on the appeal.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Closed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">Visa permanently closes the case.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d226281e326 ">Acquirer Appeal</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Appeal Submitted by Acquirer </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The acquirer files an appeal of the arbitration ruling.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa Appeal Withdrawn by Acquirer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The acquirer withdraws the appeal.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Acquirer's Appeal Rejected by Visa</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">Visa rejects the appeal filing due to a procedural error.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Visa DRM Ruling on Appeal Completed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">The DRM committee makes a final, binding decision on the appeal.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e329 ">Closed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d226281e332 ">Visa permanently closes the case.</td>

          </tr>
        </tbody>
      </table>