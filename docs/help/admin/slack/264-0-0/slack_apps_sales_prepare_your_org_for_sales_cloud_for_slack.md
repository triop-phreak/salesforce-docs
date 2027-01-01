---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f0819acb7b3d1f0aaa419879f060a9cb2d3fd6ac50527738960db101520b649
title: Preparing for Sales Cloud for Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_sales_prepare_your_org_for_sales_cloud_for_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_prepare_your_org_for_sales_cloud_for_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f98e218bdec51557b95b40ad06d5e6d804a523c37b016aab19ccdc47d9a218d
description: Before you turn on the app and roll it out to your users, take some initial planning steps, and complete some initial setup in Salesforce.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Preparing for Sales Cloud for Slack

Before you turn on the app and roll it out to your users, take some initial planning steps, and complete some initial setup in Salesforce.

## Assign App Permissions

Assign these Sales Cloud for Slack permissions to relevant users and to Salesforce admins and Slack admins completing Sales Cloud for Slack setup. Doing so gives users access to Salesforce data from Slack, and allows admins to add the Sales Cloud for Slack app to Slack workspaces.

- The app permission Slack Sales User
- The system permission Connect Salesforce with Slack

You can assign Sales Cloud for Slack app permissions in either of these ways:

- Assign these permissions to existing permission sets that are assigned to relevant users and admins.
- Create a new permission set, add the permissions, and assign the permission set to relevant users and admins or to relevant user profiles.

For help, see [User Permissions](https://help.salesforce.com/s/articleView?id=platform.admin_userperms.htm&type=5&language=en_US) or [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US).

## Verify That Users Have Object Permissions to View and Edit Records from Slack

Salesforce object permissions control users’ access to view and edit accounts, contacts, leads, and opportunities from the Sales Cloud for Slack app. For example, to view opportunities from Slack, a user must have the Read permission for opportunities. To edit an opportunity, a user must have the Edit permission for opportunities. Salesforce admins can update their users' access by [editing object permissions in user profiles](https://help.salesforce.com/s/articleView?id=platform.perm_sets_object_perms_edit.htm&type=5&language=en_US).

## Verify Which Fields Users Can Access from Slack

When you work with Salesforce records from Slack, you can adjust the record layout for accounts, leads, and opportunities. You can change required fields from the Object Manager, but usually, fields are marked as required as part of a business decision made by your company. Without access to the required fields, users can’t save new or updated records from Slack. [Learn more about field views](https://help.salesforce.com/s/articleView?id=slack_apps_digital_hq_record_layout.htm&language=en_US).

## Prepare for the Update Opportunity Next Step Reminder

If you set up the notification Send Slack Reminder When Opportunity Next Step is Unchanged, you must enable [Opportunity Field History](https://help.salesforce.com/s/articleView?id=sales.opp_history.htm&type=5&language=en_US) for the opportunity Next Step field. You can enable opportunity field history from the [Object Manager](https://trailhead.salesforce.com/en/content/learn/modules/setup-quick-look/learn-to-use-setup-and-the-object-manager). Go to the Opportunity page and click the **Fields & Relationships** tab. Then click **Set History Tracking**. Last, enable Opportunity Field History for the opportunity Next Step field.

## Plan Your Sales Channel Strategy

To make sure that your teams get the most out of sales channels, work with someone at your company in a sales operations or sales leadership role. Together, you can determine your strategy and how sales channels best fit into your sales process. Then share your strategy with anyone who you give permission to create sales channels.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:28.49002849002849%">
          <col style="width:71.5099715099715%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Why and when to create a sales channel</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Decide why your teams need sales channels and let that decision determine when to
                create them. For example:</p>
              <ul>
                <li>Create sales channels to align and collaborate with your team and cross-functional
                  partners. Typically, this type of collaboration happens after the Discovery or
                  Qualification stages or at any time you need your team to rally around a quote or
                  proposal. Sales channels are also helpful if multiple sales reps are selling different
                  products to the same account. </li>
                <li>Create sales channels to introduce an informational hub for nonessential team members
                  to stay up to date on a deal or an account’s history. Choose this type of collaboration
                  when your deal specifics are established and you’re ready to share updates with others.
                </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">How many sales channels to create</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">The number of sales channels that you need depends on your deal volume and your sales
              team. If you cover a couple accounts that have multiple opportunities, or you work with the
              same sales team across all your opportunities, a single sales channel can make sense. If you
              have 20 opportunities or your sales team changes across opportunities, it makes more sense
              to set up multiple sales channels. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Who to invite to the sales channel</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">When you set up the sales channel, add your core sales team members to the
              channel. As deals progress through the sales cycle, add other cross-functional team
              members that have roles in the later stages. For example, your Legal counsel or
              contract approver isn’t included in the demo stages of your deal. Add those team
              members as the deal reaches phases that include contract discussions. Also consider
              whether to create a public or private channel. Any stakeholder can join public
              channels. To join a private channel, an existing channel member must invite the
              stakeholder. You can't set a private channel to public later.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">What to name a sales channel </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Establish a common naming convention to make it easy for your sales teams to find
              sales channels and prevent team members from creating duplicate channels. For example,
              #oppty-opportunity-name, #acct-account-name, or #sales-acct-name-oppty-name is a convention
              you can use that’s based on which records are in the channel. You can also establish
              conventions based on the purpose of the channel, as described in the Why and when to create
              a sales channel section.</td>

          </tr>
        </tbody>
      </table>

## Manage Roles to Add Sales Teams to Feed Channels

If you prefer not to use role hierarchy to assign groups to feed channels, create a channel available to everyone in your Salesforce org. Then either automatically add everyone to the channel or let users decide to join manually based on their own interest.

You can use Salesforce roles to add members to feed channels during the setup process in Salesforce. Consider setting up role hierarchy so you can add groups of Salesforce users as channel members. See [Controlling Access Using Hierarchies](https://help.salesforce.com/s/articleView?id=platform.security_controlling_access_using_hierarchies.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)

Note While the role that you add gains channel access, roles above the added role in your role hierarchy don’t automatically inherit channel access.

You can also add members one-by-one later in Slack.