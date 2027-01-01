---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbb193875db65cd531f840edf26f4353c4155b4eb4566e02a50f1cfe0e40687d
title: Credit Qualifying Points to Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/credit_qualifying_points_to_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.credit_qualifying_points_to_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 494b2d81ca016b1a828668ab26e19ead899cb92f3be5655bdf16cede9048348d
description: A Credit Qualifying Points to Members job calculates and credits qualifying points to members. This process credits points awarded to the member since it was last run.
products:
  - Loyalty Management
release: "264"
---
# Credit Qualifying Points to Members

A Credit Qualifying Points to Members job calculates and credits qualifying points to members. This process credits points awarded to the member since it was last run.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled</td></tr></tbody></table>

A Credit Qualifying Points to Members template calculates and updates the members’ points balance aggregating the points for all qualifying currencies credited to the member since the job was last run. The points are grouped by each member and currency, and they’re based on whether the activity date belongs to the current or previous reset cycle. If the transaction belongs to the previous reset cycle, the balance is added to the previous period.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)

Important The Credit Qualifying Points to Members Data Processing Engine template is only available in orgs where the setting to update qualifying point balance of loyalty program members in real time is turned off.

The key nodes used in the Credit Qualifying Points to Members Data Processing Engine template include the following.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47937e75">Node Value</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47937e78">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47937e81">Node Type</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e75 ">
            <p>Loyalty Ledger</p>
            <p>Loyalty Member Currency</p>
            <p>Loyalty Program Currency</p>
            <p style="margin-bottom:0;">Loyalty Program</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e78 ">Data sources used in the job for calculating qualifying points.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e81 ">Data Source</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e75 ">Add Loyalty Program Currency Type to Ledger</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e78 ">Adds the loyalty program currency type to ledgers.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e81 ">Join</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e75 ">Add Loyalty Program Name to Ledger</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e78 ">Adds the loyalty program name to ledgers.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e81 ">Join</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e75 ">Filter Qualifying Points Accrued</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e78 ">Filters ledgers that have qualifying points for the loyalty program.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e81 ">Filter</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e75 ">Qualifying Points Accrued by Member</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e78 ">Gets the current point balance from the Loyalty Member Currency record.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e81 ">Join</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e75 ">Compare Dates</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e78 ">To identify the rows to process, Compare Dates calculates to see if ledgers were
            created after the last points accrual. To determine if the points were added to the current
            or previous period’s Qualifying Point balance, Compare Dates calculates to see if the
            activity date is after the last points reset date. And to ensure that rows aren't processed
            if the Qualifying Point Reset process for the previous period hasn't been run, it calculates
            to determine if the next points reset date is after the ledger creation date.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e81 ">Formula</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e75 ">Ledger Records For Aggregation</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e78 ">Filters ledgers that were created after the last time when qualifying points were
            credited to members.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e81 ">Filter</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e75 ">Total Accrued Qualifying Points</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e78 ">Calculates the total qualifying points to be credited for a member. The points are
            grouped by each member and currency, and by whether the activity date belongs to the current
            or previous reset cycle.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e81 ">Group and Aggregate</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e75 ">Points Accrued Until Current Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e78 ">Calculates the total points accrued by a member as of the current date.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e81 ">Formula</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e75 ">Total Qualifying Points Accrued Until Current Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e78 ">Calculates the total qualifying points accrued by a member up to the current date. The
            points are grouped by each member and currency.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e81 ">Group and Aggregate</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e75 ">Update Member Balance And Last Accrual Process Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e78 ">Updates the Total Accrued Points field in the Loyalty Member Currency object and
            updates the Last Accrual Processed Date field.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47937e81 ">Writeback Object</td>

        </tr>
      </tbody>
    </table>

**Input Variables**

You can define the input parameters for the calculation job so that the input values are passed at the time of job execution. These input values are considered while defining the filter criteria and expressions in different nodes. The input variable defined for Credit Qualifying Points is **Loyalty Program Name**. The value is passed while executing the Data Processing Engine job.