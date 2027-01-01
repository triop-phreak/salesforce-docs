---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d53c62729aa503271b6b15607a1ca91e9b284711c45c4f0b06e60397319ed12
title: Enable Financial Services Cloud for Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/fsc_slack_app_enable_financial_services_cloud_for_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.fsc_slack_app_enable_financial_services_cloud_for_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78d16def9f1b14be3d674a4f2a84d998c80ee3563219304c254bfc9b7b69348b
description: First, enable the Slack apps option in Salesforce. Then turn on the Financial Services Cloud for Slack setting.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Enable Financial Services Cloud for Slack

First, enable the Slack apps option in Salesforce. Then turn on the Financial Services Cloud for Slack setting.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20529e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20529e60 ">To use Salesforce with Slack:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20529e60 ">Connect Salesforce with Slack</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20529e60 ">To enable Interaction Summaries and Financial Deal Management:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20529e60 ">
              <p>Financial Services Cloud Extension permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20529e60 ">To set up Slack apps and features:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20529e60 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Slack, and then select **Enable Slack for Salesforce**. Accept the terms of service and select your preferred record detail settings. For more information, see [Enable Slack for Salesforce](https://help.salesforce.com/s/articleView?id=slack_apps_enable.htm&type=5&language=en_US).
2. From Setup, in the Quick Find box, enter Slack, and then select **Financial Services Cloud for Slack**.

#### See Also

- [Enable and Configure Interaction Summaries](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_enable_config_interaction_summaries.htm)
- [Enable and Configure Financial Deals](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_enable_config_deal_management.htm)