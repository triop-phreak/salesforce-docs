---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64f1222f3a803633bd4328f7ac2f3452a5b03d94e08909e9b35a41567dd8a8de
title: Create a Broadcast Topic Type for a Feed Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_sales_create_broadcast_topic_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_create_broadcast_topic_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f663ec73621e4e6227879149b639c5bb44d27d655be64bbc4ce4cbc533f4f8f1
description: A broadcast topic type directs the kind of announcements that are sent to your feed channels. In addition to the predefined Deals Won and Deals to Watch topic types, you can create other topics, each with its own feed channel. Assign a broadcast topic type for each feed channel that you create.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Create a Broadcast Topic Type for a Feed Channel

A broadcast topic type directs the kind of announcements that are sent to your feed channels. In addition to the predefined Deals Won and Deals to Watch topic types, you can create other topics, each with its own feed channel. Assign a broadcast topic type for each feed channel that you create.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18216e33">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18216e33 ">To add topics to Slack:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18216e33 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. In App Launcher, enter Broadcast Topics, and select **Broadcast Topics**.
2. Select **Setup** | **Edit Object**.
3. In the Fields and Relationships section, click **Topic Type**.
4. Under Topic Type Picklist Values, click **New**.
5. Add each topic type on its own line.
6. Click **Save**.