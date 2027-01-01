---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 628666a402669b27e055eb7a946fa70cfaad3ffb38c16443b00ac5cc6d5b88dc
title: Control Which Element Runs Next in a Flow Approval Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_build_logic_route.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_build_logic_route.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57f616dd3f5ee7fded14fa8765c2f39e75c488eff8aa97340e4c552416c11e9d
description: Flow approval processes use Auto-Layout in Flow Builder. In Auto-Layout, elements on the canvas are spaced and connected automatically. Use Go To connectors when you have elements that don’t follow the usual consecutive auto-layout path.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Control Which Element Runs Next in a Flow Approval Process

Flow approval processes use Auto-Layout in Flow Builder. In Auto-Layout, elements on the canvas are spaced and connected automatically. Use Go To connectors when you have elements that don’t follow the usual consecutive auto-layout path.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d244630e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d244630e62 ">To open, edit, or create a flow approval process in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d244630e62 ">
              <p>Manage Flow</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Approval Designer</p>
            </td>

          </tr>
        </tbody>
      </table>

A flow approval process can contain Decision elements and Stage elements, but there’s no Loop element like there is for a flow. Instead, to repeat a sequence of one or more elements in a flow approval process, use Go To connectors.

To add a Go To connector, you must have at least 2 elements in your flow approval process.

1. Directly after the element that you want to change the connector for, click ![../images/flow\_builder\_new\_plus\_sign\_icon.png](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/orchestrator_fbuilder_circleplus.png).
2. Click **Connect to element**.
3. Click ![plus sign on an element in the connect to element mode](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow_builder_element_plus_sign_for_connector.png) on the element that you want to connect to.

The original element has a dotted line connection to the specified element.