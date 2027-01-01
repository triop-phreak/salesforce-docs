---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb1c56455cd35985aae9de0241d271d2110046ce5389da3f25f83bc24c2b85a8
title: Activate a Feed Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_sales_add_feed_channels.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_add_feed_channels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3282bf4723562df72817ce9b6a21480f4ee4b81cda7d59bd944b464b70a4245f
description: "Set up Slack feed channels so that users can see notifications about deals that your team is watching or have closed. Two predefined feed channels are available: Deals to Watch and Deals Won. You can also create feed channels and broadcast topics for other announcements."
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Activate a Feed Channel

Set up Slack feed channels so that users can see notifications about deals that your team is watching or have closed. Two predefined feed channels are available: Deals to Watch and Deals Won. You can also create feed channels and broadcast topics for other announcements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10109e27">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10109e27 ">To set up Slack apps and features:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10109e27 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Ideally, set up feed channels and broadcast topics before you have users connect to Sales Cloud for Slack for the first time. That way, users see their available channels in their Slack welcome message when they first log in.

1. From Setup, in the Quick Find box, enter Slack, and select **Sales Cloud for Slack**.
2. Select a channel and click **Activate Channel**.
3. Add the users who can access the channel. If you don’t want to add everyone, edit the user roles.
4. Select the workspace that you want to add the feed channel to.
5. Choose whether the channel is public or private.
    
    Users can view or join a private channel only by invitation. Anyone in the team’s Slack workspace can view or join a public channel.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)
    
    Note After a channel is set to private, you can’t change it to public.
6. Select whether to automatically add users in the selected roles to the channel now or to have users join the feed channel manually. If you opted to include the channels in users’ welcome message, they can find the channel easily.
    
    If you’re adding Salesforce users to feed channels using roles, user roles from your role hierarchy that are above the role that you select don’t inherit access to the channel.
7. Click **Next**.
8. To create the feed channel and invite users, click **Activate Channel**.

- **[Create a Broadcast Topic Type for a Feed Channel](https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_create_broadcast_topic_type.htm&release=264.0.0&type=5)**  
    A broadcast topic type directs the kind of announcements that are sent to your feed channels. In addition to the predefined Deals Won and Deals to Watch topic types, you can create other topics, each with its own feed channel. Assign a broadcast topic type for each feed channel that you create.
- **[Create a Feed Channel](https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_create_a_feed_channel.htm&release=264.0.0&type=5)**  
    Keep users up to date on announcements using your own feed channel. A channel must be connected to a broadcast topic.
- **[Deactivate a Feed Channel](https://help.salesforce.com/s/articleView?id=slack.slack_app_sales_deactivate_feed_channels.htm&release=264.0.0&type=5)**  
    Sales Cloud for Slack comes with two preconfigured feed channels, Deals-to-Watch and Deals-Won, which you can activate to keep you up to date on important progress and deal closings. To deactivate these channels, you have two options: deactivate the flow sending notifications to these channels or archive the channel completely.

#### See Also

- [Controlling Access Hierarchies](https://trailhead.salesforce.com/en/content/learn/modules/business_process_automation/flow?trail_id=automate_business_processes)
- [Controlling Access Using Hierarchies](https://help.salesforce.com/s/articleView?id=platform.security_controlling_access_using_hierarchies.htm&type=5&language=en_US)