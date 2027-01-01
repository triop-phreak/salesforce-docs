---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 552741850b9ea6124557a739064ec45039dc96e82776f36d5f202d7f79487c9f
title: Create Records in Chatter Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_group_records_creating.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_group_records_creating.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38fff83cffa6f35a8a046d653d6129d798f4cbb4951b5ab6f44127b4e04bb27a
description: Use the group publisher to create records in Chatter groups.
products:
  - Experiences
release: "264"
---
# Create Records in Chatter Groups

Use the group publisher to create records in Chatter groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53654e82">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53654e82 ">To create a record in Chatter groups:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53654e82 ">Create on the object</td>

        </tr>
      </tbody>
    </table>

The actions that are available to you in the group publisher depend on a few things:

- Your permissions
- Your role in the group
- The group type
- The way your administrator has configured the group publisher

Here are some facts about records in group feeds:

- Depending on how your administrator configures the groups publisher layout, you can create account, contact, lead, opportunity, contract, campaign, case, and custom object records. Other objects aren’t supported.
- When you create a record in a group, a record creation post appears in several places. For example, it appears in the group feed, on your profile, in the record feed, and in your company’s Chatter feed. Only users with the necessary permissions (via license, profile, permissions, and sharing rules) can view the record and the record creation feed post.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_tip.png)
    
    Tip Filter the group feed to **Show All Updates** to view record creation posts.
- All comments on the record creation post appear in the group feed. In the group feed, you see the comments that are made in the record feed and by users who don’t belong to the group.
    
    For example, John creates a record in a private group. The record creation post appears in the group feed and in the record feed. Sally isn’t a member of the same private group, but she has access to the record detail page and the record feed. Sally comments on the record creation post in the record feed, and it appears in the private group’s feed.
- Record visibility in groups respects user permissions and sharing access rules in your organization. Group members with permissions can view the record and comment on it from any context. For example, they can comment in a group, on the owner’s profile, on the record detail page, and in the company’s Chatter feed.
    
    Group members without permissions, such as Chatter Free users, can’t see the record or the record feed in the group or anywhere else.
- You can’t create records in groups that allow customers.
- If your administrator has enabled [adding records to groups](https://help.salesforce.com/s/articleView?id=experience.collab_group_records_add_follow.htm&release=264.0.0&type=5 "Add records to groups to collaborate on and discuss the records as a team."):
    
    - Creating a record within a group automatically creates a group-to-record relationship. This relationship is the same as when you add an existing record.
    - The group records list displays the records that you create, in addition to the records that you add.
    
    You can [remove records from Chatter groups](https://help.salesforce.com/s/articleView?id=experience.collab_group_records_remove.htm&release=264.0.0&type=5 "Remove the records that you no longer use from your Chatter groups.").