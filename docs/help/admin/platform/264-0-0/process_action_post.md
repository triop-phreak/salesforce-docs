---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c43132766691aec7cc9b71f48d24677d12e47f23063d323b1c4ef95fdf759de7
title: Create a Chatter Post from a Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/process_action_post.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.process_action_post.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71e1a16c5d43da38a871fd44bf6263195df3e02df26135590587ff0032898b99
description: Post to the feed of a user, a Chatter group, or the record that started the process.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create a Chatter Post from a Process

Post to the feed of a user, a Chatter group, or the record that started the process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class="" id="process_action_post__d3351e343"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="process_action_post__d3351e347"><a name="process_action_post__d3351e347"></a><strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107161e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="process_action_post__d3351e977">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107161e84 ">To create, edit, or view processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107161e84 ">
              <p>Manage Flow</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Support and updates for Process Builder have ended as of December 31, 2025. This means that support won't be provided for any process and bugs in the Process Builder product won't be fixed. See [Workflow Rules & Process Builder End of Support](https://help.salesforce.com/s/articleView?id=001096524&type=1&language=en_US).

After December 31, 2025, existing processes continue to run, and you can activate, deactivate, and edit them; however, we recommend using Flow Builder. To migrate existing processes, plan your [switch to Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow_learning_map.htm&release=264.0.0&type=5 "Flow Builder combines the capabilities of workflow rules and Process Builder in a single point-and-click tool, making it easier to create a triggered process. If you created triggered processes with workflow rules or Process Builder, use the Migrate to Flow tool to move them to Flow Builder. Start by migrating and testing in a sandbox environment before moving your new flows to production.") and use the [Migrate to Flow](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow.htm&release=264.0.0&type=5 "Use the Migrate to Flow tool to convert your Process Builder processes and workflow rules into Flow Builder, including scheduled actions. The tool also supports partial migration of processes for most actions.") tool. For new automations, create flows in [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&release=264.0.0&type=5 "Automation reduces repetitive work and helps your team complete tasks faster and more accurately. With Flow Builder, you can build simple or complex automations, forms, and guided experiences with no code. You can add forms to Salesforce pages and Experience sites, and launch flows using buttons, record triggers, or schedules.").

This action is available only if your organization has Chatter enabled. The feed item appears as if the user who started the process—by creating or editing a record—created the post.

- **[Post to a User’s Chatter Feed from a Process](https://help.salesforce.com/s/articleView?id=platform.process_action_post_user.htm&release=264.0.0&type=5)**  
    Post to the feed of a user by identifying a specific user in your organization or a User lookup field on a record.
- **[Post to a Chatter Group from a Process](https://help.salesforce.com/s/articleView?id=platform.process_action_post_group.htm&release=264.0.0&type=5)**  
    Post to the feed of a specific Chatter group.
- **[Post to a Record’s Chatter Feed from a Process](https://help.salesforce.com/s/articleView?id=platform.process_action_post_record.htm&release=264.0.0&type=5)**  
    Post to the feed of the record that started the process.
- **[Mention a User or Group in a “Post to Chatter” Process Action](https://help.salesforce.com/s/articleView?id=platform.process_action_post_mention.htm&release=264.0.0&type=5)**  
    When you post to a Chatter feed from a process, you can mention users if you can reference the corresponding User ID field from the field picker.

#### See Also

- [Chatter Settings](https://help.salesforce.com/s/articleView?id=experience.collab_enable.htm&language=en_US)
- [Considerations for Processes That Post to Chatter](https://help.salesforce.com/s/articleView?id=platform.process_considerations_chatter.htm&release=264.0.0&type=5 "The Post to Chatter action doesn’t support Experience Cloud sites, and there are some limitations around what you put in the message.")