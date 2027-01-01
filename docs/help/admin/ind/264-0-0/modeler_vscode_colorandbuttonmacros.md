---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a582f9032d9d155dbfea964b74b2277678dd2a0eb3e2cad4f5d6a811ee0a2eb
title: Color and Button Macros
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_colorandbuttonmacros.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_colorandbuttonmacros.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17deeeacce9f9a9597f3b3a77f61d8604269083d91db42d9138a372398bc4e86
description: Learn about color and button macros that are used with the UI components in the Consumer Goods Offline mobile app. Standard colors and buttons use macros that define color values by using the RGBA color model.
products:
  - Consumer Goods
release: "264"
---
# Color and Button Macros

Learn about color and button macros that are used with the UI components in the Consumer Goods Offline mobile app. Standard colors and buttons use macros that define color values by using the RGBA color model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

## Color Macros

Color macros define the standard colors used in the Consumer Goods Cloud Offline mobile app. They use the RGBA color model to specify red, green, blue, and alpha channels for a color. The alpha channel specifies the level of opacity, or transparency, of the color. For example, the color macro named Color1 defines white as `rgba(255,255,255,1)`, and the color macro named Black defines the values `rgba(0,0,0,1)`.

Customize existing color macros or create new ones for the Consumer Goods Cloud Offline mobile app by going to the Colors subtab of the Mobile App Themes tab in the Sync Management app.

![Various color macros in the default Salesforce theme](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_colormacros.png)

## Button Macros

Button macros define the background, border, and font colors for various primary and secondary buttons types in the Consumer Goods Cloud Offline mobile app. Button macros define colors with RGB or RGBA values, or they can use a color macro. For example, have the default background color of all primary buttons use the Color1 color macro to define white.

Customize existing button macros or create new ones for the Consumer Goods Cloud Offline mobile app by going to the Buttons subtab of the Mobile App Themes tab in the Sync Management app.

![Button Macros in the default Salesforce theme](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_buttonmacros.png)

Keep these considerations in mind when you configure color and button macros.

## Macro Name

- A color or button macro name begins with an uppercase letter. For example, `Color31`.
- A color or button macro name uses the camel-case format when it has more than one word.
- Every color and button macro name must be unique.

## Colors or Values

- A color starts and ends with a hashtag (#).
- Colors in button macros can contain only alphanumeric characters, leading and trailing hashtags, and parentheses around alpha channel values. For example, `#Color31#`.
- To add transparency to a color macro in a button macro, append an alpha channel value, in parentheses, to the color macro name. For example, `#Color31(0.5)#` is the Color31 macro with an alpha channel set to 0.5.
- Color values are strings that can’t exceed 63 characters.
- A button macro can refer to up to five color macros. If you define a macro with references to more than five other macros, an error occurs.
- Valid alpha channel values range from 0.000 to 1. The alpha channel value is ignored when:
    - alpha channel value is less than 0.
    - alpha channel value is greater than 1.
    - alpha channel value isn’t a number.
    - alpha channel fraction value is greater than 999.

- **[Button Types](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_buttontypes.htm&release=264.0.0&type=5)**  
    Learn about the standard types of buttons in the Consumer Goods Cloud Offline mobile app.

#### See Also

- [Manage Color and Button Macros](https://help.salesforce.com/s/articleView?language=en_US&id=sf.se_task_color_button_macros.htm)
- [Button Types](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_buttontypes.htm&release=264.0.0&type=5 "Learn about the standard types of buttons in the Consumer Goods Cloud Offline mobile app.")
- [Create Color and Button Macros](https://help.salesforce.com/s/articleView?id=ind.se_task_create_col_button_macros.htm&type=5&language=en_US)
- [Edit Color and Button Macros](https://help.salesforce.com/s/articleView?id=ind.se_task_edit_col_button_macros.htm&type=5&language=en_US)