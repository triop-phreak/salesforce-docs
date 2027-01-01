---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e1e6c0f5c668a938658717e7cb5bbedc23635397e9e8d4a7e0151a3a9de5d25
title: Manage the Slack Panel on Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_salesforce_channels_manage_panel.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_channels_manage_panel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 981d162ace70d39c39e2de01922febc223b6b940c9dd5fa8319185e2db464b72
description: The Slack panel offers a streamlined way to view and collaborate in Salesforce channels. You can open and close the panel with one click, so it takes up less room on a record page than the Slack component when you aren’t using Salesforce channels.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Manage the Slack Panel on Record Pages

The Slack panel offers a streamlined way to view and collaborate in Salesforce channels. You can open and close the panel with one click, so it takes up less room on a record page than the Slack component when you aren’t using Salesforce channels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d3138e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3138e84 ">To enable the Slack panel:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3138e84 ">Salesforce admin</td>

          </tr>
        </tbody>
      </table>

## Enable or Disable the Slack Panel for Your Org

Control whether your users can access Salesforce channels from the Slack panel on record pages.

1. From Setup, in the Quick Find box, search for and select **Slack Channels for Records**.
2. Click the toggle for **Show Slack Button on Selected Objects**.

## Hide the Slack Panel on Specific Record Pages

By default, the Slack panel appears on all record pages for configured objects. You can hide the panel on specific record pages.

1. From Setup, in the Quick Find box, search for and select **Slack Channels for Records**.
2. Click the dropdown for the relevant object configuration, then select **View Record Pages**.
3. Click **Edit** for a record page configuration.
4. Select the Highlights Panel component.
5. In the property panel, select **Hide Slack button** and save your changes.

#### See Also

- [Manage the Slack Lightning Web Component on Record Pages](https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_channels_manage_component.htm&release=264.0.0&type=5 "Follow these guidelines to use Salesforce channels on a record page via the Lightning web component. When a record page contains a Slack channel component, users in Salesforce can view or create a Slack channel for that record.")