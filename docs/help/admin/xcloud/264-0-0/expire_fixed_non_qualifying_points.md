---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 950260d61b8faf479f630a780fb8c00942f7108f2f74bbc968e4d516fc788e97
title: Expire Fixed Non-Qualifying Points
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/expire_fixed_non_qualifying_points.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.expire_fixed_non_qualifying_points.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5a16632030ff236ec238711583b064615a81c7a225d88cce3a6383ee8ff0095
description: The Expire Fixed Non-Qualifying Points job calculates and expires non-qualifying points for members based on the expiration date on the ledger.
products:
  - Loyalty Management
release: "264"
---
# Expire Fixed Non-Qualifying Points

The Expire Fixed Non-Qualifying Points job calculates and expires non-qualifying points for members based on the expiration date on the ledger.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled</td></tr></tbody></table>

The Expire Fixed Non-Qualifying Points Data Processing Engine template includes these key nodes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35475e69">Node Value</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35475e72">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35475e75">Node Type</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e69 ">
            <p>Loyalty Member Currency</p>
            <p>Loyalty Program Currency</p>
            <p>Loyalty Program </p>
            <p>Loyalty Ledger</p>
            <p style="margin-bottom:0;">Journal Type</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e72 ">Data sources used in the job for calculating non-qualifying points to expire.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e75 ">Data Source</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e69 ">Add Loyalty Program Name to Program Currency</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e72 ">Adds the loyalty program name to program currency records.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e75 ">Join</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e69 ">Add Loyalty Program Details to Ledger</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e72 ">Adds the loyalty program name, currency type, and expiration model to ledgers.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e75 ">Join</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e69 ">Filter Fixed Non-Qualifying Points Accrued</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e72 ">Filters ledgers that have credited non-qualifying points to members with fixed expiry
            model.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e75 ">Filter</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e69 ">Get Points for Ledger</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e72 ">Gets the current balance from Loyalty Member Currency records.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e75 ">Join</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e69 ">Ledgers With Points To Expire</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e72 ">Identifies the ledgers to be considered for expiration.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e75 ">Formula</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e69 ">Update Process Run Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e72 ">Validates if the updated process run date is a future date and corrects it by
            setting any future date to the current date.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e75 ">Formula</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e69 ">Compare Points Expiry Date With Updated Process Run Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e72 ">Validates if the next process run date is earlier than the updated process run
            date.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e75 ">Formula</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e69 ">Filter Points To Expire</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e72 ">Filters the ledgers to be considered for expiration.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e75 ">Filter</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e69 ">Total Fixed Non-Qualifying Points To Expire</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e72 ">Aggregates the non-qualifying points to be considered for expiration. These points are
            grouped by member and currency.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e75 ">Group and Aggregate</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e69 ">Total Expirable Points</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e72 ">Calculates the total points that can be expired.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e75 ">Formula</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e69 ">Total Expired Points</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e72 ">Calculates the total points that expired.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e75 ">Formula</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e69 ">Current Points To Expire</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e72 ">Calculates the non-qualifying points, with a fixed expiry model, to be expired for the
            members since the last run.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e75 ">Formula</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e69 ">Total Points To Expire Greater Than Zero</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e72 ">Filters members with non-zero points to expire.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e75 ">Filter</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e69 ">Create Transaction Journal</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e72 ">Creates transaction journals for expiring non-qualifying points.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e75 ">Writeback object</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e69 ">Create Loyalty Ledger</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e72 ">Creates loyalty ledgers for expiring non-qualifying points.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e75 ">Writeback object</td>

        </tr>
        <tr class="">
          <td data-label="Node Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e69 ">Update Loyalty Member Currency</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e72 ">Updates total expired points, expirable points, and last expiration process run date in
            the loyalty member currency records.</td>

          <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e75 ">Writeback object</td>

        </tr>
      </tbody>
    </table>

**Input Variables**

You can define the input parameters for the calculation job so that the input values are passed at the time of job execution.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35475e326">Input Variables</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Input Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d35475e326 ">
            <p>Loyalty Program Name</p>
            <p style="margin-bottom:0;">Process Run Date</p>
          </td>

        </tr>
      </tbody>
    </table>

The Process Run Date is used to update the Last Expiration Process Run Date and to determine the unused points that are to be expired.

**Running the Job**

After the job runs, the accrued points that are eligible for expiration are expired. The Loyalty Member Currency records are updated with the latest non-qualifying points balance, which is the sum of accrued points minus redeemed and expired points.