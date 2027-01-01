---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c65ee48940f76d3bcb2892a4f20c80097ac2a1955daaea541c4d9f4f0898280d
title: Enable Actions in the Chatter Publisher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/enabling_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.enabling_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bedd77068a6e5768b8c8ac073e9b07b5d84b13e6f0bd97f59aed6c3906e0c949
description: Enabling actions in the publisher lets you add actions that you’ve created to the Chatter publisher. Actions appear on the Home page, on the Chatter tab, in Chatter groups, and on record detail pages.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Enable Actions in the Chatter Publisher

Enabling actions in the publisher lets you add actions that you’ve created to the Chatter publisher. Actions appear on the Home page, on the Chatter tab, in Chatter groups, and on record detail pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, <strong>Database.com</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d225020e86">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d225020e86 ">To enable actions in the Chatter publisher:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d225020e86 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

By default, the Salesforce Classic Chatter publisher includes the standard actions Post, File, Link, Poll, Question, and Thanks. With the actions in the publisher setting enabled, you can include nonstandard actions in the Chatter publisher too. Nonstandard actions include Create, Update, Log a Call, custom actions, and Mobile Smart Actions.

In organizations created after the Winter ‘14 release, actions in the publisher is enabled automatically.

1. From Setup, enter Chatter Settings in the Quick Find box, then select **Chatter Settings**.
2. Click **Edit**.
3. Select Enable Actions in the Publisher.
    
    Although the Enable Actions setting appears in Lightning Experience, it has no effect there.
4. Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note You aren’t required to enable actions in the publisher to use them in the Salesforce app or in third-party apps. See [Actions With and Without Chatter](https://help.salesforce.com/s/articleView?id=platform.actions_with_or_without_chatter.htm&release=264.0.0&type=5 "Use actions regardless of whether Chatter or actions in the publisher are enabled.") for more information.

- **[Set Up Actions with Chatter Enabled](https://help.salesforce.com/s/articleView?id=platform.setting_up_actions.htm&release=264.0.0&type=5)**  
    Global and object-specific actions enhance the Chatter experience for your users in Salesforce Classic and in the Salesforce app.
- **[Set Up Actions Without Chatter Enabled](https://help.salesforce.com/s/articleView?id=platform.setting_up_actions_without_chatter.htm&release=264.0.0&type=5)**  
    You can set up object-specific and global actions for the Salesforce mobile app or third-party apps, even if your org doesn’t have Chatter enabled.
- **[Actions With and Without Chatter](https://help.salesforce.com/s/articleView?id=platform.actions_with_or_without_chatter.htm&release=264.0.0&type=5)**  
    Use actions regardless of whether Chatter or actions in the publisher are enabled.