---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ea86c73aeccf9d3635177a681b1be8128d00c621c5645329ee284de7a0e61ba
title: Delete Elements in Auto-Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_elements_autolayout_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_elements_autolayout_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab0d9eaece8ab9f55cddc90ebe606058188d49889e210c3f979e5ea1b3ad6679
description: Remove elements from your flow when they're no longer needed in your automation.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Delete Elements in Auto-Layout

Remove elements from your flow when they're no longer needed in your automation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d273449e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d273449e62 ">To add and manage flow elements : </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d273449e62 ">Manage Flow </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

In auto-layout, your changes are automatically saved to your draft flow. To make your changes permanent, save your flow before you close its window in Flow Builder.

Deleting elements removes them from your flow when they're no longer needed. Decision and Wait elements require special consideration when deleting because they can have multiple outcome paths that can contain other elements that you want to keep.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note If you want to delete multiple elements, select and delete them one at a time.

1. Delete a Decision or Wait element.
    1. Click ![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/actions_icon.png) on the element card, and then select **Delete Element**.
    2. To keep the elements from a Decision outcome or Wait configuration path on the canvas after deletion, in the delete element panel dropdown, select the path that holds the elements to keep.
    3. To delete the Decision or Wait element and all of its paths, in the delete element panel dropdown, select **None, delete all paths**.
2. Delete another type of element.
    1. Click ![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/actions_icon.png) on the element card to open the actions menu, and then select **Delete Element**.