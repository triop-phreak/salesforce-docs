---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93d3353ede7cb90c00b5071c7c4092ed9868bc9b1a804af4e7452fca2c1f07b0
title: Set Up Price Logs Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_set_up_price_logs_capture.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_set_up_price_logs_capture.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8b9af0d229177b82160b9587fc4c124afe49956d9203b8050a32bac1d2445fe
description: To collect logs captured by pricing APIs, turn on Price Logs Capture.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Price Logs Capture

To collect logs captured by pricing APIs, turn on Price Logs Capture.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d190765e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190765e79 ">To turn on price logs capture:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190765e79 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

The pricing logs provide a comprehensive view of the pricing procedures being executed and are helpful in measuring the performance of the pricing APIs and for troubleshooting any issues.

When you enable Price Logs Capture, the Price Waterfall and Price Waterfall Persistence options are automatically enabled because the generated price logs are derived from waterfall data.

1. From Setup, in the Quick Find box, enter Salesforce Pricing, and then select **Salesforce Pricing Setup**.
2. Turn on Price Logs Capture.