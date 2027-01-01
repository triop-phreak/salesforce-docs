---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b3de8665fe85486745d9f220a7c1842cf56403e0de01106f27521671931ac96
title: Buttons in Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_button_in_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_button_in_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 919d7b8d6403b13f9c783ce47695f9dbf99af53b9ae837a56e0924dd93a97b5d
description: Consumer Goods Cloud Mobile App Framework supports display of buttons in lists. This feature enables Consumer Goods Cloud offline mobile app users to perform quick actions like image capturing from a mobile device and attaching it to the current list item task.
products:
  - Consumer Goods
release: "264"
---
# Buttons in Lists

Consumer Goods Cloud Mobile App Framework supports display of buttons in lists. This feature enables Consumer Goods Cloud offline mobile app users to perform quick actions like image capturing from a mobile device and attaching it to the current list item task.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

To use buttons in lists, use a binding element of the type Button in the following UI controls:

- GroupedList
- EmbeddedList
- BreadCrumbControl
- MultiSelectionGroupedList
- MultiSelectionBreadCrumbControl

## Sample Code

```
<GroupedList name="myList" searchable="true" dataSource="ProcessContext::OverviewList.Items[]">
  <Items name="Items" itemPattern="myItemPattern">
    <ItemListLayout>
      <Default>
        <Col width="10em">
          <Row layoutType="ItemSecondary" bindingId="Button1" />
        </Col>
      </Default>
    </ItemListLayout>
    <Bindings>   
      <Binding target="Button1" type="Button" binding=".displayedImageId" bindingMode="ONE_WAY" imageType=".svg"/>
    </Bindings>
  </Items>
  <Events>
    <ListButtonPressedEvent event="buttonPressed">
      <Params>
        <Param name="pKey" value=".pKey" />
      </Params>
    </ListButtonPressedEvent>
  </Events>
```

Using the binding element of the typeButton displays the button of the same bindingId in all the list items.

## Customization of Buttons in Lists

You can customize the buttons in lists using the binding type, Dynamic. You can set the typeField value of Dynamic binding as data source attribute that specifies the actual type at run time. You can show or hide buttons in the lists through customization.

## Sample Code (Customization)

```
<GroupedList name="myList" searchable="true" dataSource="ProcessContext::OverviewList.Items[]">
  <Items name="Items" itemPattern="myItemPattern">
    <ItemListLayout>
      <Default>
        <Col width="10em">
          <Row layoutType="ItemSecondary" bindingId="Button1" />
        </Col>
      </Default>
    </ItemListLayout>
    <Bindings>
      <Binding target="Button1" type="Dynamic" typeField="variantType" binding=".buttonImageIcon" bindingMode="ONE_WAY" imageType=".svg"/>
    </Bindings>
  </Items>
  <Events>
    <ListButtonPressedEvent event="buttonPressed">
      <Params>
        <Param name="pKey" value=".pKey" />
      </Params>
    </ListButtonPressedEvent>
    </Events>
</GroupedList>
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note

- Consumer Goods Cloud Mobile App Framework implicitly adds the bindingId of the short pressed button as a parameter to the ListButtonPressedEvent event.
- You can enable or disable buttons using the Edit and Access rights through Access Control List.
- You can show or hide buttons in the lists through customization.
- You can’t use two buttons of the same bindingId in the same list.
- You can use more than one button in a list with a different bindingId.
- You can also change the image displayed in the button dynamically using the binding value.
- If a resource binding is used for an image of Button binding type then no Edit and Access rights support is available.

- **[Support for Long Press of Buttons](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_buttons_longpress_support.htm&release=264.0.0&type=5)**  
    Consumer Goods Cloud Mobile App Framework displays a context menu when a user presses a button in a list for more than 0.5 seconds.
- **[Number Badge for Buttons in Lists](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_number_badges_buttons.htm&release=264.0.0&type=5)**  
    Consumer Goods Cloud (CG Cloud) Mobile App Framework supports the display of number badge for buttons in lists. This feature enables CG Cloud Offline Mobile App users to track facts such as number of images captured and attached to the current list item task. This is possible by using an additional attribute, badgeText, in the binding element of the Button type and the Dynamic type in UI controls.