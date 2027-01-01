---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a43e6300df992355a8f78edd3c66b67bbfbc389a12d30b4bd5a9465a9877c5df
title: HeaderLine Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_cockpit_ui_headline_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_ui_headline_control.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 430171c95c1aa040b1ba912356571b23e877634cbd402145148c6e15eff5b274
description: Use the HeaderLine control to create a section following the page header on the cockpit screen.
products:
  - Consumer Goods
release: "264"
---
# HeaderLine Control

Use the HeaderLine control to create a section following the page header on the cockpit screen.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Performance, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The GroupedList, MultiSelectionGroupedList, BreadCrumbControl, and MultiSelectionBreadCrumbControl controls support an optional attribute, searchBarPlacement (attribute value: HeaderLine), because of the inclusion of the Headerline control.

The HeaderLine control supports Dropdowns and ImageButtons as child elements. Dropdown control lets you filter lists and select a list item. Filter control is a standalone control within the HeaderLine control and supports two optional bindings: Visible and Editable.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note

To experience the adaptive version of this feature, see [HeaderLine Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_headerline_adaptive_ui.htm&release=264.0.0&type=5 "The HeaderLine component is a unified action bar in Adaptive UI. It hosts multiple types of action controls such as CalendarNavigation, SectionToggleButton, ImageButton, ButtonGroup, Dropdown, and MenuItems.").

## Sample Code

```
<HeaderLine name="Header">
    <Dropdown name="dropdown" textLines="1" width="20px" dataSource="ProcessContext::OverviewList.items[]">
           <Bindings>
        <Binding target="Editable" type="Editable" call="ProcessContext::OverviewList.current.address" />
        <Binding target="Visible" type="Visible" call="ProcessContext" />
        <Resource target="Headline" type="Label" id="HeadlineId" defaultLabel="HeadlineDL" />
        <Resource target="Icon" type="Image" id="IconId" />
        <Resource target="IconSelected" type="Image" id="IconSelectedId" />
        <Resource target="Label" type="Label" id="" defaultLabel="LabelDL" />
           </Bindings>
    <Items>
           <Bindings>
       <Binding target="IsSelected" type="Bool" binding=".address" bindingMode="ONE_WAY" />
       <Binding target="ItemText" type="Label" binding=".address"/>
       <Binding target="SpecialOption" type="Text" binding=".allDay" bindingMode="TWO_WAY"/>
       </Bindings>
    </Items>
       <Events>
        <DropdownOpeningEvent event="MyFilterOpening" resetMultiAreas="false">
           <HideSection name="hideSection"/>
             <Params>
             <Param name="pName" value="pValue"/>
             </Params>
        </DropdownOpeningEvent>
           <ItemsSelectedEvent event="filterSelected" resetMultiAreas="false">
             <HideSection name="hideSection"/>
             <Params>
               <Param name="pName" value="pValue"/>
             </Params>
        </ItemsSelectedEvent>
        </Events>
    </Dropdown>
</HeaderLine>
```