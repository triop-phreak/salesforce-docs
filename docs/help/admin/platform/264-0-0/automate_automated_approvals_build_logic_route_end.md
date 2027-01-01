---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68d7a67f15ea7191f828dd54eb5d2d2d46990fd3c9332aecc05aaffeea15016d
title: Add an End Element to a Flow Approval Process Path
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_build_logic_route_end.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_build_logic_route_end.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d07dafa1fda7e1cb54b57b2e16e1f952295c4a14218c6562758864a711fd0e1
description: All elements in a flow approval process are connected automatically, or they’re connected by Go To connectors that you add manually. To finish a path in your flow approval process, add an End element.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Add an End Element to a Flow Approval Process Path

All elements in a flow approval process are connected automatically, or they’re connected by Go To connectors that you add manually. To finish a path in your flow approval process, add an End element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d374201e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d374201e62 ">To open, edit, or create a flow approval process in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d374201e62 ">
              <p>Manage Flow</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Approval Designer</p>
            </td>

          </tr>
        </tbody>
      </table>

To add an End element, you must have at least 1 Decision element with 2 decision outcomes in your flow approval process.

1. After the last element in the path where you want to add the End element, click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/orchestrator_fbuilder_circleplus.png).
2. Select **End**.

The path now ends execution when this element is reached.