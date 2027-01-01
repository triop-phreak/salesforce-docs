---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3102a15c0c15466b084cf87c8f1aec7b029491f175034a8f04a40f7c008fadb3
title: Enable Verification of Member Segments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_segment_verification_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_segment_verification_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f5738ac86759903ae84b7e8a0b3a681e17a7a752bd3613450e9c803d43dded1
description: After you complete the prerequisites to verify members segments, turn on the setting that automatically verifies members' segments for loyalty process rules and the Promotion Eligibility component.
products:
  - Loyalty Management
release: "264"
---
# Enable Verification of Member Segments

After you complete the prerequisites to verify members segments, turn on the setting that automatically verifies members' segments for loyalty process rules and the Promotion Eligibility component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced and Data Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30577e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30577e70 ">To enable verification of members' Data Cloud segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30577e70 "><a name="loyalty_segment_verification_setting__loyalty_settings_permission"><!-- --></a>
              <ul id="loyalty_segment_verification_setting__loyalty_settings_permission">
                <li>System Administrator</li>

                <li>Loyalty Management</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Depending on how your company wants to verify member segments, complete these prerequisites before you turn on the setting.

- [Set Up Data Cloud for Loyalty Management](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_segment_verification_prerequisites.htm&type=5&language=en_US)
- [Find Member Segments with Data Graphs](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_promotion_segment_data_graph.htm&type=5&language=en_US)

1. From Setup, in the Quick Find box, enter Loyalty Management, and then select **Loyalty Management Settings**.
2. Turn on Verify Member Data Cloud Segment for Transactions and Promotions.
3. Select either **Query API**, **Query API for multiple data spaces**, or **Data graph**.