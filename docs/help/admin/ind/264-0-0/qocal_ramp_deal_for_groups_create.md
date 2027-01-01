---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35a7574c94a864f84645a724701b98a4762f7bd65d925451dca486aa55229822
title: Create a Ramp Deal for Groups with Single Ramp Schedule Per Transaction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_ramp_deal_for_groups_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_deal_for_groups_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: caa4684c74b3df1667288fe1c983497839e2f96049eadb5f4b286f129a1f193e
description: Turn on only Ramp Deals for Groups in Quotes and Orders to treat the entire transaction automatically as a single implicit ramp schedule.
products:
  - Revenue Cloud
release: "264"
---
# Create a Ramp Deal for Groups with Single Ramp Schedule Per Transaction

Turn on only Ramp Deals for Groups in Quotes and Orders to treat the entire transaction automatically as a single implicit ramp schedule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license, the Revenue Cloud Advanced license, or the Revenue Cloud Billing license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20884e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20884e79 ">To manage ramp deals for quote line item groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20884e79 ">Create on Quotes</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20884e79 ">To manage ramp deals for order product groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20884e79 ">Create on Orders</td>

          </tr>
        </tbody>
      </table>

1. Open a quote or order and click **Add Group**.
2. Click the group name to open the side panel.
3. Enter start and end dates. For a Yearly segment type, set the duration to exactly 365 days.
4. Turn on Is Ramped. Always use the side panel—don't use the group record page.
5. Select a segment type as **Yearly** (exactly 365 days for all segments, fixed) or **Custom** (flexible duration).
6. Save your changes.
    
    Transaction Management creates a ramp schedule and converts the group into the first segment.
7. To add subsequent segments, click **Show more actions** on the last segment and select **Clone Segment**.
8. Use **Edit Ramp Schedule** on an initial sale quote or an amended quote to rename segments, adjust dates, and change segment types.