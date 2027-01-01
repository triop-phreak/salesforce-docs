---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48913fd2d892e7e1b41e82268eb5eee0bd804d8036b5e0aa4cd6e6d6681a4219
title: Install Marketing Cloud Account Engagement for Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/pardot_slack_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.pardot_slack_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2555f15ae43766e182104d9dd0b9992f2a8eb7fea4c6c431e0d97574fef2d023
description: To use the Slack completion action, the Slack admin installs the Account Engagement app in the Slack workspace. Individual users don’t need to add the app to use the completion action. The app is available in the Slack Marketplace.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Install Marketing Cloud Account Engagement for Slack

To use the Slack completion action, the Slack admin installs the Account Engagement app in the Slack workspace. Individual users don’t need to add the app to use the completion action. The app is available in the Slack Marketplace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Account Engagement Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Slack (where approved by a workspace admin)</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16751e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16751e40 ">To install a Slack app:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16751e40 ">Slack workspace admin</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16751e40 ">To authenticate to Salesforce from Slack:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16751e40 ">Connect Salesforce with Slack</td>
          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_important.png)

Important Make sure that Slack is enabled in your Salesforce org and that you have the Connect Salesforce with Slack user permission.

1. Open the Slack Marketplace page for [Marketing Cloud Account Engagement](https://www.slack.com/apps/A02U1DU291T-marketing-cloud-account-engagement?tab=more_info).
2. Click **Add to Slack**.
3. Follow the prompts to install the app.

After the app is installed in your workspace, contact your Account Engagement admin to complete the connector setup.