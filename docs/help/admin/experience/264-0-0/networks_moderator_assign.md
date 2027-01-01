---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f53083309f80147e48022688a89a5d3d831a6a5c577bb1a0809534fff52b1a6f
title: Assign a Moderator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_moderator_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_moderator_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2915f0451d2a85500d70bd55b835dd11ee834ca996fc3d37385680a4992eeea4
description: Make one or more people moderators in your Experience Cloud site so they can keep an eye on its content.
products:
  - Experiences
release: "264"
---
# Assign a Moderator

Make one or more people moderators in your Experience Cloud site so they can keep an eye on its content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d124102e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124102e70 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124102e70 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

Moderators can be users from your internal org or external users with Access Experience Management and moderation permissions. External users who are moderators but don't have management and moderation permissions can moderate within context of the Experience Cloud site, such as directly in the site feed.

You can assign moderators by assigning a permission set that includes one or more of these moderation permissions.

 
| Permission | Lets Users |
| --- | --- |
| Moderate Experience Cloud Site Feeds | Review flagged posts and comments and take action, such as removing flags or deleting the post or comment. Moderator options for feed content are available in the site feed and in Experience Management and Experience Workspaces. |
| Moderate Experiences Files | Review flagged files they have access to and take action, such as removing flags or deleting the file. Moderator options for files are available on a file's detail page and in Experience Management or Experience Workspaces. |
| Moderate Experiences Chatter Messages | Review flagged messages and take action, such as removing a flag or deleting a message. This permission allows users access to flagged messages only in Experience Cloud sites they’re a member of. |
| Can Approve Feed Post and Comment | Approve, delete, or edit posts and comments that are pending review. |
| Moderate Experience Users | Freeze external users who are members. Moderators can freeze members on their user profile page or from an Insights report. |
| Manage Experiences | Moderate content in Experience Management or Experience Workspaces. |
| Access Experience Management | Access site pages from Experience Management and Experience Workspaces. |

You can also add these permissions to a profile. These permissions are valid for all Experience Cloud sites the user is a member of, but don't apply in your internal org.

1. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**, then click **New**.
2. Create a permission set that includes the appropriate permissions.
3. From Setup, enter Users in the Quick Find box, then select **Users**.
4. Find the user you want to be a moderator and add the permission set to their Permission Set Assignments related list.

After you grant moderator permissions to a user, keep these things in mind.

- The user can now moderate any items they have access to in all Experience Cloud sites they're a member of.
- The user can flag items even if Allow members to flag content is disabled in a site.
- Moderators can receive an email notification when a post, comment, or file is flagged by selecting the Flag an item as inappropriate email notification.