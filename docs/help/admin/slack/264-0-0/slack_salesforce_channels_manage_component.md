---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29706d911375be8a95c03828e990c2bfed49ab99005844c286fb555b99b65f02
title: Manage the Slack Lightning Web Component on Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_salesforce_channels_manage_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_channels_manage_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e5e554aef1e6ef2b7a035f6f5628ab4d7dbe63ffa435e1e0bb39ab5f1d5e546
description: Follow these guidelines to use Salesforce channels on a record page via the Lightning web component. When a record page contains a Slack channel component, users in Salesforce can view or create a Slack channel for that record.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Manage the Slack Lightning Web Component on Record Pages

Follow these guidelines to use Salesforce channels on a record page via the Lightning web component. When a record page contains a Slack channel component, users in Salesforce can view or create a Slack channel for that record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d8707e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8707e84 ">To add the Slack component to record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8707e84 ">Salesforce admin</td>

          </tr>
        </tbody>
      </table>

After you choose which objects to support in the setup process, add the Slack channel component for those record pages in Lightning App Builder.

1. From Setup, in the Quick Find box, search for and select **Slack Channels for Records**.
2. In the Configured Objects section, open the dropdown next to an object and select **View Record Pages**.
3. Click **Edit** next to a record page configuration.
4. In Lightning App Builder, drag the Slack component from the Components list to a location in the record page. You can move the component around the page to a location that suits your needs.
5. Click **Activation** to activate the record page.
6. Save your changes.

To use Salesforce channels via the Slack panel rather than the Lightning web component, see Manage the Slack Panel.

#### See Also

- [Hide the Slack Panel on Specific Record Pages](https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_channels_manage_panel.htm&release=264.0.0&type=5 "By default, the Slack panel appears on all record pages for configured objects. You can hide the panel on specific record pages.")