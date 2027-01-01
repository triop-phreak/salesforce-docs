---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 526a23be12878457e27178a594742049c6fcedb2ab93f9166f1efcb9c8b380e9
title: Create Ramp Deals for Groups with Multiple Ramp Schedules Per Transaction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_ramp_deals_groups_create_multiple_ramp_schedules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_deals_groups_create_multiple_ramp_schedules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1b6e4cd3f733eff07869918d766ab4310193a2eb26097cc3341effa2e751875
description: If your admin turned on the Multiple Ramp Schedules Per Transaction setting, create a ramp schedule for each ramp deal.
products:
  - Revenue Cloud
release: "264"
---
# Create Ramp Deals for Groups with Multiple Ramp Schedules Per Transaction

If your admin turned on the Multiple Ramp Schedules Per Transaction setting, create a ramp schedule for each ramp deal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license, the Revenue Cloud Advanced license, or the Revenue Cloud Billing license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40052e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40052e79 ">To manage ramp deals for quote line item groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40052e79 ">Create on Quotes</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40052e79 ">To manage ramp deals for order product groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40052e79 ">Create on Orders</td>

          </tr>
        </tbody>
      </table>

1. Open a quote or order and click **Add Group**.
2. Save your changes. Click the group name to open the side panel.
3. In the side panel, set **Quote Line Group Type to Ramp Schedule Group**. Save your changes.
4. Click **Show more actions** on the schedule, then click **Add Sub Group** to create the first segment.
5. Save your changes, then click the subgroup name to open the side panel.
6. Enter start and end dates and turn on Is Ramped.
7. Select a segment type.
    
    You can't edit the segment type later.
8. Save your changes.
9. To add subsequent segments, click **Show more actions** on the last segment and select **Clone Segment**.
10. Use **Edit Ramp Schedule** at the schedule level to manage names and dates.