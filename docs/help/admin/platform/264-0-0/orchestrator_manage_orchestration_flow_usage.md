---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af726d4adad9f3d4596ee659213a5cb7ff499309bdb0f1633aedc9a79c48b7b5
title: Determine Flow Usage in an Orchestration Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_manage_orchestration_flow_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_orchestration_flow_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72259ae782911939d6e1e6d3ed31cd0d1d79c7d848601716a44562f9ce92f7b5
description: Orchestration versions use flows to run interactive and background steps. Orchestration version stages and steps can use flows to evaluate complex criteria. Those criteria can determine when a background, interactive step, or MuleSoft step starts and when to mark a stage or interactive step as completed. View the flows that an orchestration version uses to understand the relationships between an orchestration version and the flows it references.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Determine Flow Usage in an Orchestration Version

Orchestration versions use flows to run interactive and background steps. Orchestration version stages and steps can use flows to evaluate complex criteria. Those criteria can determine when a background, interactive step, or MuleSoft step starts and when to mark a stage or interactive step as completed. View the flows that an orchestration version uses to understand the relationships between an orchestration version and the flows it references.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d204895e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d204895e63 ">To view usage details on the Orchestrations tab in the Automation Lightning
              app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d204895e63 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

The Uses Flows list depends on whether the selected orchestration version was created in your org. If Salesforce or a managed package provided the orchestration version, then the Uses Flows list contains no items.

1. On the navigation bar, click ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/app_launcher_icon.png).
2. In the search box, enter automation, and then select **Automation**.
    
    The Automation app opens.
3. Select the **Orchestrations** tab, click an orchestration label, and then select the **Versions** tab.
    
    The Orchestration page opens and shows a list of versions for the selected orchestration.
4. Click the link of an orchestration version name, and then select the **Usage** tab.
    
    The tab shows the flows that the orchestration version uses.
    
    ![A list of flows that a sample orchestration version uses](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/orchestrator_orchestration_version_uses_flows_view.png)