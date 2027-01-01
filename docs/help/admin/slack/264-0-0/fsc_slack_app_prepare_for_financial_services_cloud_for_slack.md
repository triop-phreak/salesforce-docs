---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a8ed1ff88b9b807e2ff71879c60b9213b2865017744fa85bf32c1f708d97e0c
title: Prepare for Financial Services Cloud for Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/fsc_slack_app_prepare_for_financial_services_cloud_for_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.fsc_slack_app_prepare_for_financial_services_cloud_for_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b1a0eb037e82aafbf8c2950a3d3eff37e718876137fe81fee4d1ec21922d7a6
description: Before you turn on the Financial Services Cloud for Slack app and roll it out to your users, complete some initial setup steps in Salesforce.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Prepare for Financial Services Cloud for Slack

Before you turn on the Financial Services Cloud for Slack app and roll it out to your users, complete some initial setup steps in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions</p>
            <p style="margin-bottom:0;">Available in: Slack (where approved by a workspace admin)</p>
          </td>

        </tr>
      </tbody>
    </table>

## Assign App Permissions

Assign these Financial Services Cloud for Slack permissions to relevant users, Salesforce admins, and Slack admins who completed setting up the Financial Services Cloud for Slack app. By doing so, users can access Salesforce data from Slack and admins can add the Financial Services Cloud for Slack app to Slack workspaces:

- The Slack Capabilities app permission
- The Connect Salesforce with Slack system permission

You can assign Financial Services Cloud for Slack app permissions in either of these ways:

- Assign these permissions to existing permission sets that are already assigned to relevant users and admins.
- Create a permission set, add the permissions, and assign the permission set to either relevant users and admins or to relevant user profiles.

For more information, see [User Permissions](https://help.salesforce.com/s/articleView?id=platform.admin_userperms.htm&type=5&language=en_US) or [Create Permission Sets.](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US)

## Verify That Users Have Object Permissions to View and Edit Records from Slack

Object permissions control users' access to view, create, edit, or delete records of a specific object within the application. Salesforce admins can update their users' access by [editing object permissions in user profiles](https://help.salesforce.com/s/articleView?id=platform.perm_sets_object_perms_edit.htm&type=5&language=en_US).

## Verify the Fields Users Can Access from Slack

When users view or edit Salesforce records from Slack, users can access the abbreviated view. This view is defined by an object’s compact layout and all required fields on that record. Without access to the required fields, users can’t save new or updated records from Slack.

You can adjust the [compact layouts](https://help.salesforce.com/s/articleView?id=platform.compact_layout_overview.htm&type=5&language=en_US) for accounts, financial deals, interactions, and interaction summaries. If you’ve never set your compact layouts, a default one is provided. You can change the required fields from [Object Manager](https://trailhead.salesforce.com/en/content/learn/modules/setup-quick-look/learn-to-use-setup-and-the-object-manager), but usually fields are marked as required as part of a business decision that's made by your company. Consider whether it's worth losing that faithfully tracked data point to avoid showing the field in Slack.