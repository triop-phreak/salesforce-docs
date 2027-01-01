---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b707db41fa0ca2c95c0a76aa8527e6aa31beb52b05466403babc86eeeff267d
title: Add the Automation Usage Component to the Orchestration Record Version Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_manage_add_usage_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_add_usage_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4419231d58841f541b0bd093cc17dea0a658048a4e2a29f36255421d573091ac
description: The Automation app shows the flows that an orchestration version uses. If you customized the Default Orchestration Version Record page, add the Automation Usage component to your page and save it as your org default.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Add the Automation Usage Component to the Orchestration Record Version Page

The Automation app shows the flows that an orchestration version uses. If you customized the Default Orchestration Version Record page, add the Automation Usage component to your page and save it as your org default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73060e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73060e63 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73060e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. On the navigation bar, click ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/app_launcher_icon.png).
2. In the search box, enter automation, and then select **Automation**.
    
    The Automation app opens.
3. Select the **Orchestrations** tab, and then click the label for any orchestration.
4. Select the **Versions** tab, and then click the name of any orchestration version.
5. Click ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/gear.png), and then select **Edit Page**.
    
    The Orchestration Version Record page opens in Lightning App Builder.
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
9. If the Activation: Orchestration Version Record Page window appears, configure the default page.
    1. Select **Assign as Org Default**.
    2. On the Assign form factor window, select the form factor that you want the org default page to be available for, and then click **Next**.
    3. Review the assignment and click **Save**.
10. Click the back arrow to exit Lightning App Builder.