---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b69e2ea662fa78d0badac63fa527022c564fd38e4c644b27dae9c1ae63c235db
title: Use the Create Ramp Schedule Guided Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_ramp_schedule_with_trial_and_proration_segments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_schedule_with_trial_and_proration_segments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 525a2b71cd2deeae8d91c9086c377b878424e4950399f898a18bb9e8d75dc913
description: The Create Ramp Schedule guided flow generates a full multi-segment deal structure in one step.
products:
  - Revenue Cloud
release: "264"
---
# Use the Create Ramp Schedule Guided Flow

The Create Ramp Schedule guided flow generates a full multi-segment deal structure in one step.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license, the Revenue Cloud Advanced license, or the Revenue Cloud Billing license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d133386e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133386e79 ">To create a ramp schedule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133386e79 ">
              <p>Create and Edit on QuoteLineGroup </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Sales rep persona</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133386e79 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133386e79 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. Open a quote or order.
2. In the Sales Transaction Line Editor actions dropdown list, select **Create Ramp Schedule**.
3. Select the schedule type.
    - **Annual**: Generates 12-month segments. The minimum total duration is 12 months.
    - **Custom**: Divides total duration into a specified number of equal-length segments.Annual and custom segment types can't coexist in the same schedule.
4. Optionally add a trial segment.
    
    A trial segment is a fixed-duration trial period (in days or months) prepended before the main schedule. Trial duration is additive—it doesn't count toward the main schedule duration.
5. Optionally specify a prorated segment position (first or last) for cases where the total duration doesn't divide evenly into full periods. A ramp schedule can contain only one trial segment (as the first segment) and one prorated segment (as the first or last segment).
6. Review the generated segments, and revise the details as needed.
    - Edit dates. Changing the first segment's start date updates the Ramp Schedule Start Date. You can only change the start date for an annual or trial segment. You can edit the start and end dates for a custom segment.
    - Edit discounts and uplifts.
7. Before generating the ramp schedule, verify:
    - There are no errors, gaps, or overlapping segments.
    - The schedule has no more than 12 segments, excluding the trial segment.
    - Segment dates are contiguous—each segment starts exactly 1 day after the previous segment ends.
8. Click **Create**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Annual Ramp with a Trial Segment"><caption>Annual Ramp with a Trial Segment</caption> <colgroup><col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Number</td><td class="slds-cell-wrap" style="vertical-align:top;">Segment Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Duration</td><td class="slds-cell-wrap" style="vertical-align:top;">Start Date</td><td class="slds-cell-wrap" style="vertical-align:top;">End Date</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">1</td><td class="slds-cell-wrap" style="vertical-align:top;">Trial</td><td class="slds-cell-wrap" style="vertical-align:top;">TRIAL</td><td class="slds-cell-wrap" style="vertical-align:top;">45 Days</td><td class="slds-cell-wrap" style="vertical-align:top;">Oct 01, 2025</td><td class="slds-cell-wrap" style="vertical-align:top;">Nov 14, 2025</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">2</td><td class="slds-cell-wrap" style="vertical-align:top;">Year 1</td><td class="slds-cell-wrap" style="vertical-align:top;">ANNUAL</td><td class="slds-cell-wrap" style="vertical-align:top;">12 months</td><td class="slds-cell-wrap" style="vertical-align:top;">Nov 15, 2025</td><td class="slds-cell-wrap" style="vertical-align:top;">Nov 14, 2026</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">3</td><td class="slds-cell-wrap" style="vertical-align:top;">Year 2</td><td class="slds-cell-wrap" style="vertical-align:top;">ANNUAL</td><td class="slds-cell-wrap" style="vertical-align:top;">12 months</td><td class="slds-cell-wrap" style="vertical-align:top;">Nov 15, 2026</td><td class="slds-cell-wrap" style="vertical-align:top;">Nov 14, 2027</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">4</td><td class="slds-cell-wrap" style="vertical-align:top;">Year 3</td><td class="slds-cell-wrap" style="vertical-align:top;">ANNUAL</td><td class="slds-cell-wrap" style="vertical-align:top;">12 months</td><td class="slds-cell-wrap" style="vertical-align:top;">Nov 15, 2027</td><td class="slds-cell-wrap" style="vertical-align:top;">Nov 14, 2028</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Annual Ramp with a Prorated Segment"><caption>Annual Ramp with a Prorated Segment</caption> <colgroup><col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Number</td><td class="slds-cell-wrap" style="vertical-align:top;">Segment Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Duration</td><td class="slds-cell-wrap" style="vertical-align:top;">Start Date</td><td class="slds-cell-wrap" style="vertical-align:top;">End Date</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">1</td><td class="slds-cell-wrap" style="vertical-align:top;">Year 1 - Prorated</td><td class="slds-cell-wrap" style="vertical-align:top;">PRORATED</td><td class="slds-cell-wrap" style="vertical-align:top;">4 months</td><td class="slds-cell-wrap" style="vertical-align:top;">Oct 01, 2025</td><td class="slds-cell-wrap" style="vertical-align:top;">Jan 31, 2026</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">2</td><td class="slds-cell-wrap" style="vertical-align:top;">Year 1</td><td class="slds-cell-wrap" style="vertical-align:top;">ANNUAL</td><td class="slds-cell-wrap" style="vertical-align:top;">12 months</td><td class="slds-cell-wrap" style="vertical-align:top;">Feb 01, 2026</td><td class="slds-cell-wrap" style="vertical-align:top;">Jan 31, 2027</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">3</td><td class="slds-cell-wrap" style="vertical-align:top;">Year 2</td><td class="slds-cell-wrap" style="vertical-align:top;">ANNUAL</td><td class="slds-cell-wrap" style="vertical-align:top;">12 months</td><td class="slds-cell-wrap" style="vertical-align:top;">Feb 01, 2027</td><td class="slds-cell-wrap" style="vertical-align:top;">Jan 31, 2028</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">4</td><td class="slds-cell-wrap" style="vertical-align:top;">Year 3</td><td class="slds-cell-wrap" style="vertical-align:top;">ANNUAL</td><td class="slds-cell-wrap" style="vertical-align:top;">12 months</td><td class="slds-cell-wrap" style="vertical-align:top;">Feb 01, 2028</td><td class="slds-cell-wrap" style="vertical-align:top;">Jan 31, 2029</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Annual Ramp with Trial and Prorated Segments"><caption>Annual Ramp with Trial and Prorated Segments</caption> <colgroup><col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"> <col style="width:16.666666666666664%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Number</td><td class="slds-cell-wrap" style="vertical-align:top;">Segment Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Duration</td><td class="slds-cell-wrap" style="vertical-align:top;">Start Date</td><td class="slds-cell-wrap" style="vertical-align:top;">End Date</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">1</td><td class="slds-cell-wrap" style="vertical-align:top;">Trial</td><td class="slds-cell-wrap" style="vertical-align:top;">TRIAL</td><td class="slds-cell-wrap" style="vertical-align:top;">30 days</td><td class="slds-cell-wrap" style="vertical-align:top;">Oct 01, 2025</td><td class="slds-cell-wrap" style="vertical-align:top;">Oct 30, 2025</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">2</td><td class="slds-cell-wrap" style="vertical-align:top;">Year 1</td><td class="slds-cell-wrap" style="vertical-align:top;">ANNUAL</td><td class="slds-cell-wrap" style="vertical-align:top;">12 months</td><td class="slds-cell-wrap" style="vertical-align:top;">Oct 31, 2025</td><td class="slds-cell-wrap" style="vertical-align:top;">Oct 30, 2026</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">3</td><td class="slds-cell-wrap" style="vertical-align:top;">Year 2</td><td class="slds-cell-wrap" style="vertical-align:top;">ANNUAL</td><td class="slds-cell-wrap" style="vertical-align:top;">12 months</td><td class="slds-cell-wrap" style="vertical-align:top;">Oct 31, 2026</td><td class="slds-cell-wrap" style="vertical-align:top;">Oct 30, 2027</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">4</td><td class="slds-cell-wrap" style="vertical-align:top;">Year 3 - Prorated</td><td class="slds-cell-wrap" style="vertical-align:top;">PRORATED</td><td class="slds-cell-wrap" style="vertical-align:top;">1 month</td><td class="slds-cell-wrap" style="vertical-align:top;">Oct 31, 2027</td><td class="slds-cell-wrap" style="vertical-align:top;">Nov 29, 2027</td></tr></tbody></table>

After creating the ramp schedule, keep in mind:

- To add products to any segment, use **Browse Catalog** from within the segment group. Products inherit the segment's Discount Percent and Uplift Percent.
- To modify an existing schedule's dates or segment types after creation, use **Edit Ramp Schedule**. The Create Ramp Schedule flow only creates new, empty ramp schedule structures—it doesn't modify existing ramp schedules.
- You can't clone a prorated segment. To extend a schedule that ends with a prorated segment, clone the last standard segment instead. The process automatically moves the prorated segment's dates forward.