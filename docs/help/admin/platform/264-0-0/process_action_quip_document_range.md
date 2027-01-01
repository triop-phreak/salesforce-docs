---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fda6f8eb2376ba0539026fe1b0b5d18cf3c9282b8cdaf6d047c0dc6b04af9a6
title: Update Content Based on a Document Range from a Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/process_action_quip_document_range.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.process_action_quip_document_range.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1466401a7f7df9ab7c487df9abd9c849755926a89f04fa90f6558687493081b5
description: Edit or add content to a defined template section, called a document range, when something changes in Salesforce.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Update Content Based on a Document Range from a Process

Edit or add content to a defined template section, called a document range, when something changes in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d295595e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="process_action_quip_document_range__d5354e977">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d295595e55 ">To create, edit, or view processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d295595e55 ">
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

Document ranges are supported only in documents and templates. To see your highlighted document ranges, use a template.

After you create a Quip action and select **Edit Document** or **Copy with Live Paste**, fill in the relevant fields to add the action to your process.

1. To add new content to a document based on a document range, select the Edit Document action.
    1. Under Location for New Content, select a document range placement. You can choose to add content after a document range, before it, or you can replace it.
        
        ![Edit Document document range options highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/process_builder/proces_action_quip_document_range_options.png)
    2. Enter the document range heading. This is the heading text in your template that marks the start of a document range.
    3. Enter your new content and save the action.
2. To live paste existing content to a template, select the Copy with Live Paste action.
    1. Choose whether you want to copy content based on an anchor link or document range content type.
    2. Enter the URL of the template or anchor link you want to copy content from.
    3. To live paste content based on document range, select a document range placement. You can choose to paste your copied content after a document range, before it, or you can replace it.
    4. Enter the URL of the template where you want to paste your copied content.
    5. Enter the document range heading of the target template that you want to use to place your copied content.
    6. Save the action.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note To replace the existing Process Builder processes and Workflow Rules with flows before Process Builder and Workflow Rules reach [end of support](https://help.salesforce.com/s/articleView?id=001096524&type=1&language=en_US), see [Quip Actions in Flow Builder](https://help.salesforce.com/s/articleView?id=xcloud.quip_automation_flow.htm&type=5&language=en_US).