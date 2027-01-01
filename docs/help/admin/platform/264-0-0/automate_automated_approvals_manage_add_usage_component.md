---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71bacec700f90af5a735e85bbfa970528377b207813b2f6a973ed9fc10e75d16
title: Add the Automation Usage Component to View Flow Approval Process Dependencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_manage_add_usage_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_add_usage_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9386903d4c894ea1447058656466caa0be2705193892806451801a760ef3b1aa
description: The Approvals app shows the flows that a flow approval process version uses and the flow versions that use a flow approval process. The Approvals app uses the default Orchestration Version and Orchestration pages to show this information. If you customized either page, add the Automation Usage component and save the updated page as your org default.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Add the Automation Usage Component to View Flow Approval Process Dependencies

The Approvals app shows the flows that a flow approval process version uses and the flow versions that use a flow approval process. The Approvals app uses the default Orchestration Version and Orchestration pages to show this information. If you customized either page, add the Automation Usage component and save the updated page as your org default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d187254e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d187254e63 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d187254e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The Approvals app and the Automation app share the Orchestration Record page and the Orchestration Version Record page. Changes you make to either page affect both apps.

1. On the navigation bar, click ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/app_launcher_icon.png).
2. In the search box, enter approvals, and then select **Approvals**.
    
    The Approvals app opens.
3. Select the **Manage All Flow Approval Processes** tile.
    
    The All Flow Approval Processes list view opens.
4. Select the page to edit.
    1. To edit the page that shows the flow versions that use a flow approval process, select the label of a flow approval process.
    2. To edit the page that shows the flows that a flow approval process version uses, select the label of a flow approval process. Next select the **Versions** tab, and then click the name of any flow approval process version.
5. Click ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/gear.png), and then select **Edit Page**.
6. Optional. To add the Automation Usage component to a tab, add a tab to an existing Tabs component.
    1. Select the Tabs component on the page layout.
    2. In the Tabs panel, click **Add Tab**.
    3. Under Tabs on the Tabs panel, click the last tab.
    4. Click the tab label, enter Usage, and then select **Usage**.
    5. Click **Done**.
7. Drag the Automation Usage component to the page layout.
    1. To add the component to a tab in a Tabs component, select the tab you want to add the component to. In the Components list, drag the **Automation Usage** component to the area labeled **Add Component(s) Here**.
    2. To add the component to the page, in the Components list, drag the **Automation Usage** component to the page.
8. Save your changes.
9. If the Activation: Orchestration Record Page or Activation: Orchestration Version Record Page window appears, configure the default page.
    1. Select **Assign as Org Default**.
    2. On the Assign form factor window, select the form factor that you want the org default page to be available for, and then click **Next**.
    3. Review the assignment and click **Save**.
10. Click the back arrow to exit Lightning App Builder.