---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee702313684066b63296663390855f793585c73b31a26afac95d1adcac3db6b2
title: Number Badge for Buttons in Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_number_badges_buttons.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_number_badges_buttons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1aa4a9031aca2f58e359ea37039abb69681c8b1c99c0d35ea665dbb1cf5587b
description: Consumer Goods Cloud (CG Cloud) Mobile App Framework supports the display of number badge for buttons in lists. This feature enables CG Cloud Offline Mobile App users to track facts such as number of images captured and attached to the current list item task. This is possible by using an additional attribute, badgeText, in the binding element of the Button type and the Dynamic type in UI controls.
products:
  - Consumer Goods
release: "264"
---
# Number Badge for Buttons in Lists

Consumer Goods Cloud (CG Cloud) Mobile App Framework supports the display of number badge for buttons in lists. This feature enables CG Cloud Offline Mobile App users to track facts such as number of images captured and attached to the current list item task. This is possible by using an additional attribute, badgeText, in the binding element of the Button type and the Dynamic type in UI controls.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The additional attribute is used in these UI controls:

- GroupedList
- EmbeddedList
- BreadCrumbControl
- MultiSelectionGroupedList
- MultiSelectionBreadCrumbControl

![Numner Badge for List Buttons](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/cg_modeler_frameworkapi_number_badge_list_buttons.png)

The number badge is displayed for buttons in lists only if the following conditions are true:

- The badgeText attribute is present in the binding element of the Button type and the Dynamic type.
- The badgeText attribute contains a valid value.

The badgeText attribute value must be prefixed with a dot (.) and must be followed by alphanumeric characters. For example, if the badgeText attribute value refers to a simple property of the bound list, the simple property value must be a single number or a single character. The value, #, is displayed on the number badge for buttons in lists if the length of the simple property value exceeds one number or one character. If the value is longer than 500 characters or is a string, the value is rejected and an error isn’t logged.

The badge doesn’t change on the pressed state of the corresponding button.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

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
      <!-- needs to be a Binding per list item not a Resource to allow for EA rights via ACL on the list -->
      <Binding target="Button1" type="Button" binding=".displayedImageId" bindingMode="ONE_WAY" imageType=".svg" longPressMenuId="longPressMenu1" badgeText =".badgeText"/>
      <Binding target="Button2" type="Button" binding=".displayedImageId2" bindingMode="ONE_WAY" imageType=".svg" longPressMenuId="longPressMenu2" badgeText =".badgeText"/>
    </Bindings>  
<!-- left out other details for brevity -->
</GroupedList>
```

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
      <!-- needs to be a Binding per list item not a Resource to allow for EA rights via ACL on the list -->
<Binding target="buttonImageIcon" type="Dynamic" typeField="variantType" binding=".buttonImageIcon" bindingMode="ONE_WAY" imageType=".svg" longPressMenuId="longPressMenu1" badgeText =".badgeText"/>
    </Bindings>  
<!-- left out other details for brevity -->
</GroupedList>
```