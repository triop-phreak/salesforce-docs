---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 713625645a4552ecf1c43d28660ee2e0a5b52a54d46b8ef2634563cdb8411557
title: Quick Actions and Record Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/actions_and_record_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.actions_and_record_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0879ab95b20e89f870df0e6fd1528c0529b887b31d4cf58d1daafd5b74119a3
description: Using record types in your organization can affect the availability of quick actions for your users.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Quick Actions and Record Types

Using record types in your organization can affect the availability of quick actions for your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and
            Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Quick actions available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
              <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, <strong>Database.com</strong>, and
              <strong>Developer</strong> Editions
            </p>
            <p style="margin-bottom:0;">Custom canvas actions available in: <strong>Professional</strong> (with Canvas enabled),
              <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

If users don’t have access to a particular record type, actions that are assigned to that record type aren’t available to them. For example, let’s say that you have a page layout that contains a mix of actions—some have no record type assigned and some are assigned to Record Type A. Users without access to Record Type A see only the nonassigned actions when they visit the page.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)

Important Don’t assign actions to the Master record type. The Master record type is a placeholder record type that’s assigned when your organization is created.

## Default Global Actions: A Special Case

If you have default global actions in your organization and you’re using record types, your users might not be able to see all the default actions that are assigned to a page layout.

Default global actions are assigned to the Master record type, which isn’t accessible to most profiles. As a result, default global actions with the Master record type that are associated with target objects that have record types configured aren’t available for most users. To fix this issue, edit the default global actions associated with those objects and reassign them to a different record type.

For example, the New Contact default global action has Contact as its target object. Let’s say you have record types set up for the Contact object, and you add the New Contact default global object to a page layout. Users who visit records based on that page layout don’t see the New Contact action because the action is assigned to the Master record type by default. Editing the New Contact default global action and assigning it to a record type other than Master makes it available for all users who have access to its assigned record type.