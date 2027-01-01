---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a9316e7eaf82ade9e7a5ceb109fc6f46a45bdcbe5a4a751ca6735d430f726dd
title: Make Assigned Work Items Accessible on a Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_build_add_work_guide.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_build_add_work_guide.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32d30f2b898c04c21bd90a2a029479f0de5d9f2094fd24bc274a169e35a1f91d
description: Add the Orchestration Work Guide component to the record page layouts for record types referenced by interactive steps. Configure the component so that assigned users can access and complete their work items.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Make Assigned Work Items Accessible on a Record Page

Add the Orchestration Work Guide component to the record page layouts for record types referenced by interactive steps. Configure the component so that assigned users can access and complete their work items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d278594e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d278594e61 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d278594e61 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. To add the component to a page layout for a record type associated with an interactive step, click ![\[Gear icon\]](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/gear.png), and then select **Edit Page**.
2. To create a page layout, from Setup, in the Quick Find box, enter App Builder, and then select **Lightning App Builder**.
    1. Click **New**
    2. Select **Record Page**, and then click **Next**.
    3. Give your record page a label, and then click **Next**.
        
        The label can be up to 80 characters.
    4. Select a page template, and click **Finish**.
3. Under Components, drag **Orchestration Work Guide** onto the page layout.
    1. (Optional) For Title, enter a name for the component to show users at run time.
    2. (Optional) For Sort Order, select the default sort order for work items.
    3. (Optional) To show the orchestration run name for each work item, select **Show Orchestration Run Name**.
    4. (Optional) To show the orchestration stage name for each work item, select **Show Orchestration Stage Name**.
    5. (Optional) To show the orchestration step name for each work item, select **Show Orchestration Step Name**.
    6. (Optional) To hide the component when the user has no assigned work items, select **Hide Work Guide When Empty**.
    7. (Optional) To open the next work item from the same orchestration run after a user completes a work item, select **Automatically Open Next Work Item**.
        
        The default behavior is that the component shows a refreshed list of work items after a user completes a work item.
4. Save your work.
5. If the page layout isn’t activated, the Page Saved window appears and asks to activate the page.

Activate your orchestration.