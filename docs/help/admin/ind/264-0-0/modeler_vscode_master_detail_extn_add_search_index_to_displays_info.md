---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e5208de7792bad2b28229d286cb19726f70eb825f002be7339bebf213565daa
title: Add Search and Index to Display List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_master_detail_extn_add_search_index_to_displays_info.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_add_search_index_to_displays_info.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2c0d5cc02ebc707cf7e1d4d831f779f4bc71516b47fad9351cb4aa5402e5aeb
description: Configure search settings for the master list and add an index bar to the UI contract for quick navigation through the list.
products:
  - Consumer Goods
release: "264"
---
# Add Search and Index to Display List

Configure search settings for the master list and add an index bar to the UI contract for quick navigation through the list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7231e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7231e60 ">To configure a detail page</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7231e60 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

Add UI controls to the detail section and bind the controls to the new business object properties. The process listens for the `itemSelected` event and uses the master detail handler action to load the business object. The business object represents one display record and the data source loads the record by using its primary key (pKey) or ID.

1. In Visual Studio Code based Modeler, open MyDisplay\_DisplayDetailsUI.userinterface.xml and locate `displayList` in the `GroupedList` control.
2. In the `GroupedList` control, add `searchable` and `index` parameters and set them to `true`.
3. Define a `SearchAttributes` node in the grouped list.
4. Save your changes.
5. To test the changes, build the contracts by running this command. `sf modeler workspace build`.
6. Restart the simulator app and verify the changes.

A search bar is added to the Display master list, where you can type to filter the list.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example Here’s a sample code for `displayList` in the `GroupedList` section. It’s the master component and gets its data from displayList in the process context. There’s an index bar for easy navigation and a search feature to find specific items. There’s also a list of items in the `displayDetailsDisplayListItems` pattern. The `GroupedList` section includes a search attribute for the Name field.

```
<GroupedList name="displayList" master="true" dataSource="ProcessContext::DisplayList.items[]" indexBar="true" searchable="true">
      <Items name="Items" itemPattern="displayDetailsDisplayListItems">
      </Items>
      <Events>
      </Events>
      <SearchAttributes>
         <SearchAttribute name="Name"/>
      </SearchAttributes>
</GroupedList>
```

The offline mobile app screen image shows the search bar and the index letters on the display list page.

![The offline mobile app screen image shows the search bar and the index letters on the display list page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/custom_master_detail_extn_add_search_index_to_masterlist.png)