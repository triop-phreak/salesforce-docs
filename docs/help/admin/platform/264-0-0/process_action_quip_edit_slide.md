---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13d8b5f54a43e9727578528324e33e6d66a12cb64d926e141e65c5147674fc46
title: Edit a Slide from a Process (Retired)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/process_action_quip_edit_slide.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.process_action_quip_edit_slide.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc1eeb9de7f8b2bff504ce88f8f9be66d179c90db449969075db5eb5b2b0434d
description: Insert a new slide or change an image in an existing slide deck.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Edit a Slide from a Process (Retired)

Insert a new slide or change an image in an existing slide deck.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class="" id="process_action_quip_edit_slide__d3594e343"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="process_action_quip_edit_slide__d3594e347"><a name="process_action_quip_edit_slide__d3594e347"></a><strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127888e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="process_action_quip_edit_slide__d3594e977">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127888e84 ">To create, edit, or view processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127888e84 ">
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

After you’ve created a Quip action and selected **Edit Document**, fill in the relevant fields to add the action to your process.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_warning.png)

Warning Quip is retiring slides on January 31, 2021. After this date, the Copy Content action in Process Builder and Flow Builder no longer works, and Slides isn’t a valid document type for the Edit Document and Create Document actions. [Tell Me More](https://help.salesforce.com/articleView?id=000355252&language=en_US&mode=1&type=1)

1. Enter a name for this action.
    
    This text appears on the canvas and helps you differentiate this action from others in your process. The name truncates to fit on the canvas.
2. Select **Slides** as the Document Type.
3. Enter the URL of the slide deck you want to edit.
4. Select **Insert New Slide** or **Change Image In Slide**.
5. Select the location in the slide deck where you want to add content.
6. To add content before or after a section, enter the slide number.
7. Use the **Advanced** section to include anchor links instead of slide numbers.
8. To add text to a slide, select **Text Layout** and add your content.
9. To add an image, select **Image Layout** and enter the URL of the image you want to add.
10. Save the action.