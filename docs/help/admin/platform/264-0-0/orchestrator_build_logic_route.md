---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 165a133fe861e240ebeec2878aa671af1b66b011d46b0fe4d99fbb98c52a2da3
title: Redirect an Orchestration Path
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_build_logic_route.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_build_logic_route.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3470eb36fa587345284f85fb2a082c9c018dfc314a5b825d926cbfd0621ec95
description: Flow Orchestration uses Auto-Layout in Flow Builder. In Auto-Layout, elements on the canvas are spaced and connected automatically. Use Go To connectors when you have elements that don’t follow the usual consecutive auto-layout path.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Redirect an Orchestration Path

Flow Orchestration uses Auto-Layout in Flow Builder. In Auto-Layout, elements on the canvas are spaced and connected automatically. Use Go To connectors when you have elements that don’t follow the usual consecutive auto-layout path.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50501e68">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50501e68 ">To open, edit, or create an orchestration in Flow Builder:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50501e68 ">Manage Flow</td>

            </tr>
          </tbody>
        </table>

To add a Go To connector, you must have at least two elements in your orchestration.

1. Directly after the element that you want to change the connector for, click ![../images/flow\_builder\_new\_plus\_sign\_icon.png](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/orchestrator_fbuilder_circleplus.png).
2. Click **Connect to element**.
3. Click ![The plus sign symbol in a square](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/orchestrator_fbuilder_squareplus.png) on the element that you want to connect to.

The original element now has a dotted line connection to the specified element.