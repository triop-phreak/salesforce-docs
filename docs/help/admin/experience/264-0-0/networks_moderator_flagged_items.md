---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f11f2e2073fa19fc20835403b9ec182c8f787915154af7d7d4b1f8f1dd3702dd
title: Moderate Flagged Items in Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_moderator_flagged_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_moderator_flagged_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebf1ccd5698b4985238ce0fce0c9aa180da340c1a09fd88e77d145856579e991
description: Moderators can review and act on flagged items in their Experience Cloud sites.
products:
  - Experiences
release: "264"
---
# Moderate Flagged Items in Your Experience Cloud Site

Moderators can review and act on flagged items in their Experience Cloud sites.

If you haven’t already, [install the Salesforce Communities Management (for Communities with Chatter)](https://help.salesforce.com/s/articleView?id=experience.networks_reporting_dashboards_package.htm&release=264.0.0&type=5 "The Salesforce Communities Management packages give community managers an essential starter set of dashboards and reports to keep tabs on activity and engagement directly in Experience Workspaces.") package from AppExchange. This package automatically installs multiple insight reports that you can use to moderate your site, such as the Flagged Private Messages and Flagged Files reports. It also automatically installs the Flagged Discussions and Flagged Direct Messages tiles to the Moderation tile in Experience Workspaces.

A small orange flag appears next to flagged items. The number next to the flag indicates how many people have flagged the item.

A few things to keep in mind.

- Moderators can only moderate items that they have access to.
- Group owners or managers can moderate items in their groups.
- Members can only flag messages sent from sites that they’re a member and that allow members to flag content.
- You can’t flag items from your internal org, the Salesforce mobile app, or in partner and customer portals.
- Site members can only flag items if the Allow members to flag content preference is enabled.
- If Allow members to flag content is disabled, only moderators can flag items and view flagged items.
- To receive an email each time an item is flagged, select **Flags an item as inappropriate** on your Email Settings page.

## Flagged Posts and Comments

Moderators can review, delete, and remove flags from posts and comments that members flag as inappropriate. Group owners or group managers can review and moderate flagged posts and comments in their groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112376e112">User Permissions
                  Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e112 ">&nbsp;</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e112 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e112 ">To moderate posts and comments:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e112 ">
                  <p>Moderate Experience Cloud Site Feeds</p>
                  <p>AND</p>
                  <p>Manage Experiences OR Create and Set Up Experiences</p>
                  <p>AND</p>
                  <p>Can Approve Feed Post and Comment</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Is a member of the Experience Cloud site</p>
                </td>

              </tr>
            </tbody>
          </table>

You can moderate flagged posts and comments from:

- The Flagged Discussions tile on the Moderation tile in Experience Workspaces.
- The Flagged feed in Chatter.
    
    If you’re using a Salesforce Tabs + Visualforce Experience Cloud site, you can see a list of flagged posts and comments on the Chatter menu. To see the Flagged feed, enable the Allow members to flag content preference.
    
    ![Screenshot of Flagged feed filter in Chatter menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/communities_moderate_flagged_feed.png)
- A custom list. You can expose a list of flagged posts and comments using Connect REST API or ConnectApi in Apex.
- The link to the post or comment from the notification email.
- The Experience Cloud site. Moderators can remove flags or delete content in the feed.

## Flagged Private Messages

Moderators can review, delete, and remove flags from private messages that members flag as inappropriate or as spam.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112376e244">User Permissions
                  Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e244 ">To moderate messages:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e244 ">
                  <p>Moderate Experiences Chatter Messages</p>
                  <p>AND</p>
                  <p>Access Experience Management
                    OR Manage Experiences OR Create and Set Up Experiences</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Is a member
                    of the Experience Cloud site</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e244 ">To view the contents of a flagged message in reports:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e244 ">Moderate Experiences Chatter Messages</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e244 ">To remove flags or delete messages in the SOAP API:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e244 ">Modify All Data</td>

              </tr>
            </tbody>
          </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_important.png)

Important

Ensure that your moderators are assigned the Moderate Experiences Chatter Messages permission, _not_ the Manage Chatter Messages permission. The Manage Chatter Messages permission allows users to see _all_ the messages in your entire Salesforce org.

You can monitor and manage flagged messages from:

- The Flagged Private Messages Insights report from the Moderation Overview page in Experience Workspaces. You can track trends and monitor spam. You can view flagged messages, who sent them, the date they were sent, and who flagged them. You can also remove flags from messages and delete messages.
- A custom report.
    
    First, create a custom report type using Networks as the primary object and Network Audits as the secondary object. Create the report using your new custom report type and add a field filter for Audited Object Type set to equal Chatter Message. Use the API to delete flagged messages.
- An API query of flagged messages.

## Flagged Direct Messages

Members can flag messages in Experience Cloud sites built using the Customer Service template. Moderators can review, delete, and remove flags from direct messages that members flag as inappropriate or spam.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112376e379">User Permissions
                  Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e379 ">To view and moderate flagged direct messages:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e379 ">
                  <p>Moderate Experiences Chatter Messages</p>
                  <p>AND</p>
                  <p>Moderate Chatter Messages and
                    Direct Messages</p>
                  <p>AND</p>
                  <p>Moderate Experience Cloud Site
                    Feeds</p>
                  <p>AND</p>
                  <p>Access Experience Management OR Manage Experiences OR Create
                    and Set Up Experiences</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Is a member of the Experience Cloud
                    site</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e379 ">To make all posts available to moderation, including direct messages, in
                  Digital Experiences Settings under Moderation Rule Settings:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e379 ">Moderation applies to all feed posts regardless of where they’re
                  visible</td>

              </tr>
            </tbody>
          </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Private messages and direct messages are separate features. Direct messages offer a richer set of features for private communication. Direct messages are based on Chatter and offer a rich text editor that supports inline images and attachments. With direct messages, you can start a message from a feed post.

1. Open Experience Workspaces.
2. Select **Moderation** and either click the Flagged Direct Messages tile or click **Moderate** | **Flagged Messages** to see the flagged items.
3. Review and act on the flagged messages.

## Flagged Files

Moderators can review, delete, and remove flags from files that members flag as inappropriate or spam. Group owners or group managers can moderate files in their groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112376e492">User Permissions
                  Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e492 ">To view the file detail page, remove flags, and delete files:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e492 ">Moderate Experiences Files</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e492 ">To moderate files:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e492 ">
                  <p>Moderate Experiences Files</p>
                  <p>AND</p>
                  <p>Access Experience Management OR Manage Experiences OR Create and Set Up
                    Experiences</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Is a member of the Experience Cloud site</p>
                </td>

              </tr>
            </tbody>
          </table>

Members can flag files that they deem inappropriate because they contain sensitive information or offensive content.

You can moderate flagged files from:

- The Flagged Files Insights report on the Moderation Overview page in Experience Workspaces. With this report, you can see flagged files, who created them, who flagged them, and how many flags each file has. You can click a link to open a file and review its content. You can remove the flag or delete the file. You can also select multiple items at once.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note After you delete a file, it remains cached for up to 90 days.
- A custom list. You can expose a list of flagged files using Connect REST API or ConnectApi in Apex.
- From the Experience Cloud site. You can remove flags or delete content on the file detail page.

To limit the size and types of files allowed in your site, go to **Administration** | **Preferences**.

## Flagged Discussions

Moderators can review, delete, and remove flags from posts and comments on discussions, and freeze or communicate with the author of those posts, all from one place.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112376e619">User Permissions
                  Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e619 ">To view flagged items, remove flags, and delete posts or comments:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e619 ">Moderate Experience Cloud Site Feeds</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e619 ">To moderate posts and comments:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112376e619 ">
                  <p>Moderate Experience Cloud Site Feeds</p>
                  <p>AND</p>
                  <p>Manage Experiences OR Create and Set Up Experiences</p>
                  <p>AND</p>
                  <p>Can Approve Feed Post and Comment</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Is a member of the Experience Cloud site</p>
                </td>

              </tr>
            </tbody>
          </table>

Moderators can view an entire discussion in context, including all comments related to a post, and sort by the newest discussions or the oldest. To access a list of flagged discussions, go to **Experience Workspaces** | **Moderation** | **Flagged Discussions**. To open a discussion thread, click **View Discussion**.

![Flagged Discussion details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/networks_flagged_disc_details.png)

To see how a post or comment was flagged and who flagged it, click a post or comment or select **View Flag Details**. You can remove the flag or delete the post or comment.

![Flagged Discussion View Flag Details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/networks_flagged_disc_context.png)

You can see which authors have a history of flagged posts and how many times a moderator deleted their posts. You can also freeze the author and send them a message.

![Flagged Discussions Moderation History](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/networks_flagged_disc_history.png)

#### See Also

- [Guidelines for Deleting Your Users’ Chatter Messages](https://help.salesforce.com/s/articleView?id=experience.collab_message_administering.htm&type=5&language=en_US)
- [Report on Experience Cloud Sites with AppExchange Packages](https://help.salesforce.com/s/articleView?id=experience.networks_reporting_dashboards_package.htm&release=264.0.0&type=5 "The Salesforce Communities Management packages give community managers an essential starter set of dashboards and reports to keep tabs on activity and engagement directly in Experience Workspaces.")
- [_SOAP API Developer Guide_: ChatterMessage](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_objects_chattermessage.htm)
- [_Apex Developer Guide_: Moderate Chatter Private Messages with Triggers](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_chattermessage_triggers.htm)
- [_Connect REST API Developer Guide_: Experience Cloud Sites Moderation Resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_communities_moderation.htm)
- [_Apex Reference Guide_: CommunityModeration Class](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_ConnectAPI_CommunityModeration_static_methods.htm#apex_ConnectAPI_CommunityModeration_static_methods)