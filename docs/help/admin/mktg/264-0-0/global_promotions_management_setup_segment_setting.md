---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2c1d244cd814b53e749e36a47e27b3fd9c2d60c68a2f979fb9b4e5fbf5db957
title: Enable Customer Segment Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_segment_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_segment_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a6bfdc980504ebcca16e68812de9138e963628c71967691693a7dd91728e64e
description: After you've completed the setup that enables marketing managers to use Data Cloud segments as promotion target audience, select how the Eligible Promotions API must verify customer segments.
products:
  - Marketing
release: "264"
---
# Enable Customer Segment Verification

After you've completed the setup that enables marketing managers to use Data Cloud segments as promotion target audience, select how the Eligible Promotions API must verify customer segments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management and Data Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16830e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16830e67 ">To enable verification of customers' Data Cloud segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16830e67 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Depending on which way your company wants the Eligible Promotions API to verify customer segments, complete these prerequisites before you turn on the setting:

- [Set up Data Cloud for Global Promotions Management](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_data_cloud_kit.htm&release=264.0.0&type=5 "Every Salesforce org that has Global Promotions Management and Data Cloud gets a data stream bundle with preconfigured Global Promotions Management-specific object data streams.")

1. From Setup, in the Quick Find box, enter Global Promotions Management Settings, and then select **Global Promotions Management Settings**.
2. Turn on Verify Customer Data Cloud Segment with Data Graphs.
3. Select either **Query API** or **Data graph**.