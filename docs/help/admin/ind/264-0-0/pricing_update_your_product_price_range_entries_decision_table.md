---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6609e4fda26c7c1ebd0ca83a700c6b496e1fbffc3ab4eac028bc474d966697b
title: Update Your Product Price Range Entries Decision Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_update_your_product_price_range_entries_decision_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_update_your_product_price_range_entries_decision_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83121ea79a12f260fbe8b9b49fab496dddd18de58cd4abb328468f62e1c120f0
description: For users who previously enabled minimum price tracking, update your decision table to include the newly introduced option for tracking maximum prices. If you enable maximum price in Price Tracking History settings without this update, your pricing procedure will fail during execution.
products:
  - Revenue Cloud
release: "264"
---
# Update Your Product Price Range Entries Decision Table

For users who previously enabled minimum price tracking, update your decision table to include the newly introduced option for tracking maximum prices. If you enable maximum price in Price Tracking History settings without this update, your pricing procedure will fail during execution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150915e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150915e84 ">To edit decision tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150915e84 ">Salesforce Pricing Design Time User</td>

          </tr>
        </tbody>
      </table>

If you're using the Price Tracking feature for the first time and have enabled both maximum and minimum price settings, you can use the predefined Product Price Range Entries V2. This will automatically map to record both the minimum and maximum price of a product.

1. From App Launcher, search for and select **Lookup Tables**.
2. Select the **Product Price Range Entries** decision table.
3. Deactivate the decision table.
4. Click Edit.
5. Click Save & Next.
6. To record the maximum price of a product, under Results, click **+Add Results**.
7. In the Source Object Field, enter and select **MaxRecordedPrice**.
8. Click **Save & Next**.
9. Click **Save & Next** again.
10. Click **Finish**.
11. Activate your decision table.