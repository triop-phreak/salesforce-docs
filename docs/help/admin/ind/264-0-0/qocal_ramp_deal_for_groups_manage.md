---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2378e6c45bf9e083a57d1b2ee0c781405f013968106bccad079aba2c10e3d64
title: Manage a Ramp Deal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_ramp_deal_for_groups_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_deal_for_groups_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e498bd21c324c63431aa7f11bc8eda51f1dbd05068cce53e52538add99fc059
description: After you create a group ramp schedule, use these actions to manage segments and lines.
products:
  - Revenue Cloud
release: "264"
---
# Manage a Ramp Deal

After you create a group ramp schedule, use these actions to manage segments and lines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license, the Revenue Cloud Advanced license, or the Revenue Cloud Billing license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60022e83">Action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60022e86">Level</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60022e89">What It Does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60022e92">Supported quotes or ramp Schedules</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e83 ">Browse Catalogs</td>

            <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e86 ">Segment</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e89 ">Adds products into the current segment or all subsequent ramp schedule group
              segments. If you use Browse Catalogs at the quote or order level instead, products
              are added only to the first group as non-ramped lines. </td>

            <td data-label="Supported quotes or ramp Schedules" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e92 ">All quote types and ramp schedules.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e83 ">Clone Segment</td>

            <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e86 ">Segment</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e89 ">Creates the next segment by copying lines and updating the start and end dates
              for the new segment. You can copy only the ramped lines or all the lines. </td>

            <td data-label="Supported quotes or ramp Schedules" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e92 ">
              <ul>
                <li>Initial Sale Ramp Deal</li>

                <li>Auto-generated ramp schedule on Amendment and Renewal Quotes </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e83 ">Delete Segment</td>

            <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e86 ">Segment</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e89 ">Deletes a segment and all its lines. Only available at the start or end of a
              schedule. You can't use the Bulk Delete option on a quote or order that contains a
              group ramp schedule. </td>

            <td data-label="Supported quotes or ramp Schedules" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e92 ">
              <ul>
                <li>Initial Sale Ramp Deal</li>

                <li>Newly cloned segment on auto-generated ramp schedule on Amendment and Renewal
                  Quotes </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e83 ">Remove from Schedule</td>

            <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e86 ">Segment</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e89 ">Removes a segment from the schedule and converts its lines to non-ramped lines.
              Only available at the start or end of a schedule.</td>

            <td data-label="Supported quotes or ramp Schedules" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e92 ">New ramp schedule segments</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e83 ">Edit Ramp Schedule</td>

            <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e86 ">Schedule or Segment</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e89 ">Shows options to edit the names, start dates, and end dates of segments. If you
              change a segment's start and end dates, Transaction Management automatically updates
              the dates of all the line items within the segment. Available at the segment level
              when only Ramp Deals for Groups in Quotes and Orders is turned on. Available at the
              schedule level when both Ramp Deals for Groups in Quotes and Orders and Multiple
              Ramp Schedules Per Transaction are turned on.</td>

            <td data-label="Supported quotes or ramp Schedules" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e92 ">New ramp schedule segments.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e83 ">View Past Segments</td>

            <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e86 ">Schedule</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e89 ">Shows a summary of segments that are in the past. Available for auto-generated
              asset ramp schedules in amendments created after enabling Multiple Ramp Schedules
              Per Transaction.</td>

            <td data-label="Supported quotes or ramp Schedules" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e92 ">Auto-generated ramp schedule on Amendment Quotes.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e83 ">View Ramp Details</td>

            <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e86 ">Line</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e89 ">
              <p>Shows a summary of a ramped line, including its quantity, price, and dates
                across all the segments it's part of. </p>
              <p style="margin-bottom:0;">Available only for ramped line
                items.</p>
            </td>

            <td data-label="Supported quotes or ramp Schedules" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e92 ">This ramp action is only available on ramped lines for all quote types.</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e83 ">Delete</td>

            <td data-label="Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e86 ">Line</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e89 ">Deletes a line item and all its related ramped line items in subsequent
              segments. If you add the same product back to a ramp segment, the product is treated
              as a separate line and a new asset is created for it.</td>

            <td data-label="Supported quotes or ramp Schedules" class="slds-cell-wrap" style="vertical-align:top;" headers="d60022e92 ">
              <ul>
                <li>New ramp schedule lines</li>

                <li>Auto-generated ramp schedule lines on all quote types. </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>