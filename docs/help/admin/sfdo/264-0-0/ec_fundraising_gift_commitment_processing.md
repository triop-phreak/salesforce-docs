---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45d0f71c7ecad685ddcf092d97522de8166e493364450e83b70ce0c35afabcfa
title: Gift Commitment Processing in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_gift_commitment_processing.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_gift_commitment_processing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd1d80b8539b67d892df85ca5edd2b28a7a64a178e580fff0538b2e070dde167
description: Fundraising offers a structured and automated method to manage and process gift commitments based on the associated gift commitment schedule and gift transactions.
products:
  - Education Cloud
release: "264"
---
# Gift Commitment Processing in Education

Fundraising offers a structured and automated method to manage and process gift commitments based on the associated gift commitment schedule and gift transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119431e39">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e39 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e39 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions with Education Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

When you create a gift commitment record, Fundraising automatically runs the relevant flow to trigger these actions based on the schedule that you defined for the flow.

- Identifies the next upcoming installment as per the current or next schedule and updates the Next Transaction Date and Next Transaction Amount fields
- For a recurring commitment, creates a gift transaction for the next upcoming installment in the schedule if the Create Recurring Schedule Transaction setting is selected.
- Updates the Current Schedule, Effective Period, and Effective Interval fields based on the current schedule

Updates the commitment status based on these conditions:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119431e108">Condition</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119431e111">Commitment Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119431e114">Updated Commitment Status</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e108 ">The type of the current schedule is Pause Transactions.</td>

          <td data-label="Commitment Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e111 ">Recurring</td>

          <td data-label="Updated Commitment Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e114 ">Paused</td>

        </tr>
        <tr class="">
          <td data-label="Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e108 ">
            <p>The number of most recent past consecutive unpaid transactions on the commitment matches the value in the Lapsed Unpaid Transaction Count setting.</p>
            <p style="margin-bottom:0;">When Lapsed Unpaid Transaction Count setting is 0, the status doesn't update. </p>
          </td>

          <td data-label="Commitment Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e111 ">Recurring, Custom</td>

          <td data-label="Updated Commitment Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e114 ">Lapsed</td>

        </tr>
        <tr class="">
          <td data-label="Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e108 ">
            <p>The number of most recent past or current consecutively failed transactions for a commitment matches the value in the Failing Transaction Count setting.</p>
            <p style="margin-bottom:0;">When Failing Transaction Count setting is 0, the status doesn’t update.</p>
          </td>

          <td data-label="Commitment Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e111 ">Recurring, Custom</td>

          <td data-label="Updated Commitment Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e114 ">Failing</td>

        </tr>
        <tr class="">
          <td data-label="Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e108 ">The commitment’s initial schedule begins while the current commitment status is Draft.</td>

          <td data-label="Commitment Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e111 ">Recurring, Custom</td>

          <td data-label="Updated Commitment Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e114 ">Active</td>

        </tr>
        <tr class="">
          <td data-label="Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e108 ">The type of the current schedule is Create Transactions.</td>

          <td data-label="Commitment Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e111 ">Recurring</td>

          <td data-label="Updated Commitment Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e114 ">Active</td>

        </tr>
        <tr class="">
          <td data-label="Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e108 ">The current commitment status is Lapsed, but the number of past consecutive unpaid transactions on the commitment does not match the value in the Lapsed Unpaid Transaction Count setting.</td>

          <td data-label="Commitment Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e111 ">Recurring, Custom</td>

          <td data-label="Updated Commitment Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e114 ">Active</td>

        </tr>
        <tr class="">
          <td data-label="Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e108 ">The current commitment status is Failing, but the number of past or current consecutively failed transactions for a commitment does not match the value in the Failing Transaction Count setting.</td>

          <td data-label="Commitment Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e111 ">Recurring, Custom</td>

          <td data-label="Updated Commitment Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e114 ">Active</td>

        </tr>
        <tr class="">
          <td data-label="Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e108 ">The commitment has no ongoing or future schedules and no unpaid transactions, and the Auto Close Recurring Commitment setting is selected.</td>

          <td data-label="Commitment Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e111 ">Recurring</td>

          <td data-label="Updated Commitment Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d119431e114 ">Closed</td>

        </tr>
      </tbody>
    </table>