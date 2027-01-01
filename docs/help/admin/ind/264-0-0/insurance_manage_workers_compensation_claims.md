---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0af9ead81392da2a2296a25c07a92e59f00494a8676954bc920cdf3a982b51b3
title: Manage Workers’ Compensation Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_manage_workers_compensation_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_manage_workers_compensation_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e6e25950aa2578ce7f05522af435a38e45cec8a1663bf4c2fa63528837fa20b
description: Track claimant earnings that are used to calculate compensation, establish recurring payment schedules, and track formal progress toward someone's capacity to return to work after sustaining a work-related injury or other disability. Objects designed for workers' compensation claim administration make compliance easier for claims adjusters and help get timely, accurate payments to injured workers.
products:
  - Insurance
release: "264"
---
# Manage Workers’ Compensation Claims

Track claimant earnings that are used to calculate compensation, establish recurring payment schedules, and track formal progress toward someone's capacity to return to work after sustaining a work-related injury or other disability. Objects designed for workers' compensation claim administration make compliance easier for claims adjusters and help get timely, accurate payments to injured workers.

For example, Anna has a workers' compensation insurance plan through her employer, Cloud Kicks. After she's injured on the job, Anna visits a doctor, files a workers' compensation claim, and submits doctor's notes that certify her capacity to work. She receives workers' compensation payments every two weeks until she's fully recovered.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">
            <p style="margin-bottom:0;">
              <strong>Event Timeline for the Injured Party</strong>
            </p>
          </td>

          <td class="slds-cell-wrap" rowspan="2" style="vertical-align:top;">
            <p style="margin-bottom:0;">
              <strong>Records Managed by the Claims Adjuster</strong>
            </p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">
              <strong>Date</strong>
            </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">
              <strong>Event</strong>
            </p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">January 10</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">File workers' compensation claim</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <strong>Claim</strong>
            </p>
            <p>Claim participants include:
            </p>
            <ul>
              <li>
                <p>Anna, the claimant.</p>
              </li>

              <li>
                <p>Vandelay Medical Care, Anna's medical provider.</p>
              </li>

              <li>
                <p>Cloud Kicks, Anna's employer, the workers' compensation policy holder.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">January 11</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Submit doctor's note that says Anna has 0% work capacity for the next 3 months</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <strong>Party Certified Capacity</strong>
            </p>
            <p>The Party Certified Capacity record shows details captured from a worker's certificate of capacity, such as the party's capacity to work, a timeline for recovery, and the return to work.</p>
            <p>The percentage of capacity is used to calculate compensation for claim payouts. Based on Anna's initial diagnosis, her payments are calculated as 100% of her income.</p>
            <p style="margin-bottom:0;">Workers typically get re-certified periodically to confirm the initial prognosis.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;">
            <div style="text-align:center;">
              <img style="width:400px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_partycertifiedcapacity_sample.png" alt="Party Certified Capacity details">
            </div>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">January 11</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Provide proof of prior income</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <strong>Party Income</strong>
            </p>
            <p>The Party Income record stores claimant earnings that are used to calculate compensation for claim payouts. Define this as the amount a claimant earned before getting injured or disabled. For <strong class="uicontrol">Claim</strong>, enter the workers' compensation claim associated with the party income. For <strong class="uicontrol">Party</strong>, enter ClaimParticipant.</p>
            <p>
              <strong>Claim Payout Plan</strong>
            </p>
            <p>The Claim Payout Plan tracks the amount to pay to a claimant on a scheduled or recurring basis, typically used for weekly wage compensation.</p>
            <p>The payout plan includes details such as payment frequency, duration, and payouts. Anna's plan sets a payment schedule of every two weeks for the next 3 months.</p>
            <p style="margin-bottom:0;">Claims adjusters can see scheduled payments when they review claim financials.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;">
            <div style="text-align:center;">
              <img style="width:400px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_claimpayoutplan_sample.png" alt="Claim Payout Plan details">
            </div>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">January 31, February 15, February 28</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Receive 100% workers' compensation payments</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <strong>Claim Coverage Payment Detail</strong>
            </p>
            <p style="margin-bottom:0;">A batch process issues a payment on scheduled dates per the Claim Payout Plan.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">March 2</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Submit doctor's note that says Anna has 50% work capacity for the next month.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <strong>Party Certified Capacity</strong>
            </p>
            <p>Good news! Anna's recovering nicely and can return to work sooner than planned. A new Party Certified Capacity record defines her payments as 50% of her income.</p>
            <p>
              <strong>Claim Payout Plan</strong>
            </p>
            <p style="margin-bottom:0;">Anna's new Claim Payout Plan schedules payments every two weeks for the next month.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">March 15, March 31</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Receive 50% workers' compensation payments</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <strong>Claim Coverage Payment Detail</strong>
            </p>
            <p style="margin-bottom:0;">A batch process issues a payment on scheduled dates per the Claim Payout Plan.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">April 1</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Return to work full-time</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">After the final scheduled payment is issued and Anna returns to work, the claims adjuster's job is done.</p>
          </td>

        </tr>
      </tbody>
    </table>

To prepare your org for workers' compensation claim management:

- Configure the Claim Participant card to show different fields (1) and actions (2) depending on whether a participant is an injured party, healthcare provider, employer, or in a different role.
    
    ![Participants tab with fields and actions highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_participants_workerscomp_800.png)
- Add workers' compensation data to the Claim page layout. For example, show the income used to calculate payments, the certificates of capacity to return to work, and recurring payment schedules.
    
    ![Lost Wages tab with Party Income, Party Certified Capacities, and Claim Payout Plans related lists](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_lostwages.png)
- Create batch processes that issue workers' compensation payments on scheduled dates based on claim payout plans.