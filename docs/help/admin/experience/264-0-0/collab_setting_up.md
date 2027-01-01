---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eea3000b9bfab81b0f2ae58d6224b7721b7529c315ac71607edeae022a170208
title: Salesforce Chatter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_setting_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_setting_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f5220802b1c15e1ff60c2b40a574686279e169dc266c9906b8507445f7b42ba
description: With Chatter, users can collaborate on sales opportunities, service cases, campaigns, and projects with embedded apps and custom actions. Salesforce channels, which bring Slack into Salesforce, are another way to collaborate on records. In new orgs created in Summer ’26 and later, Salesforce channels are enabled by default, and Chatter is disabled. You can enable Chatter in these orgs if necessary, and you can continue to use Chatter in existing orgs.
products:
  - Experiences
release: "264"
---
# Salesforce Chatter

With Chatter, users can collaborate on sales opportunities, service cases, campaigns, and projects with embedded apps and custom actions. Salesforce channels, which bring Slack into Salesforce, are another way to collaborate on records. In new orgs created in Summer ’26 and later, Salesforce channels are enabled by default, and Chatter is disabled. You can enable Chatter in these orgs if necessary, and you can continue to use Chatter in existing orgs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Pro Suite</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42057e84">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42057e84 ">To enable Chatter:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42057e84 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

For information on using Slack to collaborate in Salesforce, see [Salesforce Channels](https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_channels.htm&type=5&language=en_US).

In orgs where Chatter is turned off, enable Chatter for any features that require access to Chatter functionality or the Chatter APIs. See [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US)

- **[Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&release=264.0.0&type=5)**  
    Beginning in Summer ’26, Chatter is default disabled in new orgs. In some editions, Salesforce channels are default enabled in new orgs, and in others, admins can turn on this feature. With Salesforce channels, you can use Slack to communicate on record pages in Salesforce. You can still opt to use Chatter to communicate in Salesforce, or you can opt to use Salesforce channels for internal communications and Chatter for external communications. If you have any features that require Chatter functionality or APIs, such as Case Feed or an Experience Cloud site, enable Chatter in Setup.
- **[Profile-Based Chatter Rollout Overview](https://help.salesforce.com/s/articleView?id=experience.collab_pbr.htm&release=264.0.0&type=5)**  
    A profile-based rollout of Chatter makes Chatter available to a controlled set of users instead of all users in your organization.
- **[Encryption for Chatter](https://help.salesforce.com/s/articleView?id=experience.collab_admin_encryption.htm&release=264.0.0&type=5)**  
    Encryption for Chatter lets you encrypt sensitive data when it’s stored, and not just when it’s transmitted over a network. As of the Winter ’18 release, mass encryption and decryption of Chatter data is generally available. To enable encryption for Chatter, contact support for help with setting it up.
- **[Chatter Settings](https://help.salesforce.com/s/articleView?id=experience.collab_enable.htm&release=264.0.0&type=5)**  
    Configure various Chatter features and customize the Chatter experience for your users on the Chatter Settings page in Setup.
- **[Publisher Actions and Layouts](https://help.salesforce.com/s/articleView?id=experience.collab_admin_publisher_actions.htm&release=264.0.0&type=5)**  
    Actions add functionality to the Chatter Publisher in Salesforce Classic. Actions let your users do more in Salesforce across all devices.
- **[Enable Code Snippets and Assign Permissions to Use Them](https://help.salesforce.com/s/articleView?id=experience.collab_admin_code_snippets.htm&release=264.0.0&type=5)**  
    Use code snippets to enter syntax-highlighted code samples through the Chatter publisher. To make code snippets available, enable them and assign the permission to use them. There are two ways to enable code snippets and assign permission: through a user profile (step 1) or through a permission set (step 2). Code snippets are available in Lightning Experience and Experience Builder sites that are based on the Customer Service template.
- **[Assign Pin Post Permission](https://help.salesforce.com/s/articleView?id=experience.collab_admin_pin_post.htm&release=264.0.0&type=5)**  
    Pin your most critical information to the top of a feed. In group and topics feeds, an authorized user can pin up to three posts. A pinned post stays in place until an authorized user unpins it. After you enable post pinning through Chatter Settings, you can assign the Pin Posts in Feeds permission through a permission set or a user profile.
- **[Feed Tracking](https://help.salesforce.com/s/articleView?id=experience.collab_feed_tracking_overview.htm&release=264.0.0&type=5)**  
    Feed tracking detects changes to tracked record fields and posts them as updates in the What I Follow feed. Users who follow a record see those updates in their view of What I Follow, with one exception: Updates that users make themselves aren’t posted to What I Follow. Users can see those updates in their profile feeds.
- **[Chatter Email Settings and Branding](https://help.salesforce.com/s/articleView?id=experience.collab_admin_email_settings.htm&release=264.0.0&type=5)**  
    You can change the format of your company’s outgoing emails and control whether users receive email notifications.
- **[Add Your Custom Brand to Email Notifications](https://help.salesforce.com/s/articleView?id=experience.collab_admin_email_customize.htm&release=264.0.0&type=5)**  
    Customize your company’s Chatter email notifications to show your company’s sender information, footer text, and footer logo.
- **[Chatter Post Actions and Layouts](https://help.salesforce.com/s/articleView?id=experience.collab_admin_feed_item_actions.htm&release=264.0.0&type=5)**  
    Actions on posts and comments appear in the drop-down menu on a post or comment. Users can edit, bookmark, mute, and delete posts, add topics, and create tasks from posts.
- **[Group Layouts](https://help.salesforce.com/s/articleView?id=experience.collab_admin_group_layouts.htm&release=264.0.0&type=5)**  
    The group layout lets you customize which fields, buttons, actions, and lists appear in Chatter groups. Changes to the group layout affect all groups in your organization, but they appear only on the group pages in the Salesforce mobile app. Changes to the group publisher appear in both the full Salesforce site and the Salesforce mobile app.
- **[Topics for Objects](https://help.salesforce.com/s/articleView?id=experience.collab_admin_topics.htm&release=264.0.0&type=5)**  
    Topics for objects offers a powerful way to crowdsource your company's key themes and issues. Users can add topics to records to organize them by common themes.
- **[Customize Chatter Influence](https://help.salesforce.com/s/articleView?id=experience.collab_influence_customize.htm&release=264.0.0&type=5)**  
    Customize activity thresholds for posts, comments, and likes to improve the Chatter influence calculation.
- **[Allow Users to Thank Their Coworkers](https://help.salesforce.com/s/articleView?id=experience.chatter_thanks_enable.htm&release=264.0.0&type=5)**  
    Recognize your coworkers with thanks badges and post your thanks directly to the Chatter feed.
- **[Guidelines for Deleting Your Users’ Chatter Messages](https://help.salesforce.com/s/articleView?id=experience.collab_message_administering.htm&release=264.0.0&type=5)**  
    Salesforce administrators with the Manage Chatter Messages permission can access all users’ private messages via SOAP API. You can view and delete any message (for example, for compliance).
- **[Report on Chatter with the Dashboards Package](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_reporting.htm&release=264.0.0&type=5)**  
    The Chatter Dashboards package for Salesforce Classic includes multiple dashboards, over 100 reports, and custom report types. Use the dashboards to monitor and manage Chatter engagement.
- **[Chatter Desktop](https://help.salesforce.com/s/articleView?id=experience.collab_admin_chatter_dt.htm&release=264.0.0&type=5)**  
    Control access to Chatter Desktop and install and configure the Chatter Desktop Managed Version.