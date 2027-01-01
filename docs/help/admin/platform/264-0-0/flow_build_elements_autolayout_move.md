---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 499dc635ef2a36a6ff52d426d0fa4a171bdd897a3473bcac5ffb4d81f6a99ea8
title: Move Elements in Auto-Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_elements_autolayout_move.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_elements_autolayout_move.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 204c579f11e7f32f173c99d9dd2b3e86d9351a227ec0d630aeedbfe8da8b64c3
description: Relocate elements within your flow to reorganize the flow logic and improve readability.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Move Elements in Auto-Layout

Relocate elements within your flow to reorganize the flow logic and improve readability.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d332653e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d332653e61 ">To add and manage flow elements : </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d332653e61 ">Manage Flow </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

Move elements to reorganize your flow logic. Decision and Wait elements have special considerations when moving because they can have multiple outcome paths that can contain other elements.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note To move an element with the keyboard, select it on the canvas, cut it with Ctrl+x (Windows) or Cmd+x (macOS), and then paste it in the new location with Ctrl+v (Windows) or Cmd+v (macOS).

1. Move a Decision or Wait element.
    1. Click ![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/actions_icon.png) on the element card to open the actions menu, and then select **Cut Element**.
    2. To keep the elements from a Decision outcome or Wait configuration path on the canvas after cutting, from the cut element panel dropdown, select the path that contains the elements that you want to keep.
    3. To cut the Decision or Wait element and all of its paths, in the cut element panel dropdown, select **None, cut all paths**.
    4. To paste the cut Decision or Wait element, in the new location, hover over ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/flow_plus_icon.png), and then click ![paste](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_paste_icon.png).
2. Move an element other than a Decision or Wait element.
    1. Click ![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/actions_icon.png) on the element card to open the actions menu, and then select **Cut Element**.
    2. To paste the cut element, in the new location, hover over ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/flow_plus_icon.png), and then click ![paste](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_paste_icon.png).