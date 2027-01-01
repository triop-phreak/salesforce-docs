---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c83e9514c68cf7bcad2b2091b4668289d7a215cca76067e97d2deeb53483673a
title: Create a Private Slack Channel for Adherence Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_create_a_private_slack_channel.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_a_private_slack_channel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10a9897c74f463103330a688236958c6975eba7039287b1e20ae46c0e27285c5
description: Create a channel in Slack, add resources and post alerts.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create a Private Slack Channel for Adherence Alerts

Create a channel in Slack, add resources and post alerts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Workforce Engagement</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128926e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128926e69 ">To create Slack channels and add apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128926e69 ">Slack workspace member permissions to create private channels and add apps</td>

          </tr>
        </tbody>
      </table>

1. In Slack, select **Add channels**, and then select **Create a new channel**.
2. For the channel name, enter adherence-alerts or similar.
3. Set the channel to **Private**, and create the channel.
4. Open `#adherence-alerts`, select the channel name, and then select **Members**.
5. Add the people who monitor adherence.
6. Open **Agents & apps**, select **Add agents and apps**, and add **Service Cloud for Slack**.
    
    Service Cloud for Slack posts the Slack message to the private channel. If the app isn't installed, install it from Slack Apps Setup in Salesforce, and then add it to the channel.
7. Copy the channel ID with either method.
    - In the Slack desktop app, open `#adherence-alerts`, select the channel name, open **About**, and copy **Channel ID**.
    - In Slack in a browser, open `#adherence-alerts`. The channel ID is the last segment of the URL, for example `C*****` in `app.slack.com/client/E*********/C0123456789`.