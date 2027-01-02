---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb3da4b9b8c3b9870a2f0e1fef530a0b05292358237707cc3433d7da3399d33a
title: Dynamic Color Ranges
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/Dynamic_Color_Ranges.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/Dynamic_Color_Ranges.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0db59192d8843b9315b2d98c72ab8b67729e5891a65ac22eabcb43110f8fe32f
description: With dynamic color ranges, you can link color ranges to a parameter's value, enabling you to visualize data trends more effectively
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Dynamic Color Ranges

With dynamic color ranges, you can link color ranges to a parameter's value, enabling you to visualize data trends more effectively. By using parameter actions, you can dynamically update color ranges based on selections or mark hovers, and you can link the start, center, and end points of the color range to a parameter. This not only allows for customization but also helps to ignore outlier data that might skew the color palette. You can also synchronize range values across visualizations on a dashboard, leading to faster insights.

## Use supported field and color palette types

You can use a dynamic color range with continuous fields, typically measures. They can be applied to quantitative color palettes in Tableau, including sequential and diverging color palettes.

### Sequential color palettes

Typically, a sequential palette shows a single color, varying in intensity. You must specify at least the two end colors in the sequential color range.  
  
![An orange sequential color palette option.](/tableau/current/en-us/public/desktop/en-us/Img/dcr_sequential.png)

### Diverging color palettes

A diverging color palette is like two sequential palettes that share a color in the middle but have different extremes. This type of palette shows two ranges of values using color intensity (how dark or light) to show the magnitude of the number and the actual color (orange or blue) to show which range the number is from. Diverging palettes are most commonly used to show the difference between positive and negative numbers.  
  
![A red and blue diverging color palette option in Tableau.](/tableau/current/en-us/public/desktop/en-us/Img/dcr_divergeng.png)

## Configure a dynamic color range based on mark selection

Starting in Tableau 25.3, you can automatically update the color range based on selected marks, eliminating the need for separate parameter and parameter action workflows.

To configure the Start, Center, or End points of your color range:

1. On the Marks card, select Color, then choose Edit Colors…
2. From the dropdown menu for the desired range point (Start, Center, or End), select Update on interaction.
3. Return to your visualization and click on a mark to set the corresponding value for the chosen range point.

Repeat this process for any other range points you wish to dynamically update.  
  
![Edit colors dialog box with option to set start, center, and end to update on interaction.](/tableau/current/en-us/public/desktop/en-us/Img/dynamic_color_selection.png)

## Configure a dynamic color range with an existing parameter

You can also configure a dynamic color range on any quantitative, continuous field used in an existing parameter.

1. After your parameter has been set up, select Colors on the Marks card.
2. Select Edit Colors…
3. In the Edit Colors dialog box, expand the dropdown next to the start and end point. You can choose Automatic or Custom, or you can use a parameter to set the color range to update dynamically with parameter actions.  
      
    ![Configure a dynamic color range with the edit color dialog box.](/tableau/current/en-us/public/desktop/en-us/Img/dcr_edit_colors.png)

## Connect a dynamic color range to a parameter action

You can type in any value you want in a parameter control to ensure a more efficient color contrast. For a more interactive solution, you can configure the parameter so that the color range point is tied to a parameter action.

1. To do this, [create a parameter action](https://help.tableau.com/current/pro/desktop/en-us/actions_parameters.htm#Create) with these properties:
2. Set the Source Sheet to the worksheet or a sheet on a dashboard.
3. Set the Target Parameter to the parameter that you want to be tied to the dynamic color range.
4. Set the Source Field to a continuous measure used to encode color.
5. Set the Aggregation:
    
    - Use Minimum or First Quartile for the start of the color range.
    - Use Maximum or Third Quartile for the end of the color range.
6. Make sure that Clearing the selection will is set to Keep current value. This ensures that your color palette changes persist between interactions.  
      
    ![Add a parameter action dialog with a dynamic color range set to a continuous field.](/tableau/current/en-us/public/desktop/en-us/Img/dcr_parameteraction.png)

With this parameter action, your color range dynamically updates as you interact with marks on the viz.

## Understand limitations and edge cases

Dynamic color ranges aren’t updated within [Stories](https://help.tableau.com/current/pro/desktop/en-us/stories.htm).

If you delete the parameter used for the dynamic color range, then the range value will be set to the most recent parameter value. The next time you edit the color, you'll receive a message to choose a new parameter for the dynamic color range.