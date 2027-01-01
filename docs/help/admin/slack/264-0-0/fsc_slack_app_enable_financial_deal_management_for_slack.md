---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e1a2ed7e6ee52f566f330c221db9646d1e761ba27ab5225828ac619697373b0
title: Enable Financial Deal Management for Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/fsc_slack_app_enable_financial_deal_management_for_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.fsc_slack_app_enable_financial_deal_management_for_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 075e976698914fdd18da3b9d2b7eb3c8e0b6d9dc33024a015fdcc94c2fd495c3
description: Turn on the Financial Deal Management for Slack setting.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Enable Financial Deal Management for Slack

Turn on the Financial Deal Management for Slack setting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions</p>
              <p style="margin-bottom:0;">Available in: Slack (where approved by a workspace admin)</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7909e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7909e61 ">To use Salesforce with Slack:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7909e61 ">Connect Salesforce with Slack</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7909e61 ">To enable Interaction Summaries and Financial Deal Management:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7909e61 ">
              <p>Financial Services Cloud Extension permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7909e61 ">To set up Slack apps and features:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7909e61 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

You must enable Interaction Summaries and Financial Deal Management features in Salesforce and also have access to the Slack app.

1. From Salesforce Setup, in the Quick Find box, enter Slack, and select **Financial Services Cloud for Slack**.
2. Turn on **Slack for Financial Deal Management**.