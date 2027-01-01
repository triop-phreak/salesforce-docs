---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 009a8b2a1f6c8a0a0ea7b8a295de1efb9509b8ab5a78308dbb595fa308acc41d
title: Enable Advocate Segment Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_segment_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_segment_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be094591330a39673151b542b4a1df38a8e24ec6d4fb6fe397e7341c470ee898
description: After you’ve completed the setup that enables marketing managers to use Data 360 segments as promotion target audience, select how the Refer A Friend widget and the Referral Advocate Enrollments API must verify advocate segments.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Enable Advocate Segment Verification

After you’ve completed the setup that enables marketing managers to use Data 360 segments as promotion target audience, select how the Refer A Friend widget and the Referral Advocate Enrollments API must verify advocate segments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing and <span>Data 360</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15481e77">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15481e77 ">To enable verification of advocates’ <span>Data 360</span>
              segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15481e77 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Depending on which way your company wants to verify advocate segments, complete these prerequisites before you turn on the setting:

- [Set Up Data 360 for Referral Marketing](https://help.salesforce.com/s/articleView?id=mktg.referral_setup_segment_prerequisites.htm&language=en_US)
- [Find an Advocate’s Segment with Data Graph](https://help.salesforce.com/s/articleView?id=mktg.referral_marketing_setup_segment_data_graph.htm&language=en_US)

1. From Setup, in the Quick Find box, enter Referral Marketing Settings, and then select **Referral Marketing Settings**.
2. Turn on Verify Advocate Data 360 Segment with Data Graphs.
3. Select either **Query API** or **Data graph**.