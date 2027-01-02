---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20efad33b35ca79d4e9367879c228ea969034ae4e3e067eac0a43de010c967bf
title: Use Dynamic Axis Ranges
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/dynamic_axis_ranges.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/dynamic_axis_ranges.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 78e921af7eacbe7eef5b84b44c3630a54c408c9c00909de911106999a8dfab58
description: Use dynamic axis ranges to update a view's axis based on a parameter or user selection.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Use Dynamic Axis Ranges

It's key that your users understand the range represented in a viz so that they can correctly analyze the data. Especially when analyzing multiple vizzes in a dashboard or multiple worksheets at the same time, it can be easy for users to misinterpret data when the range of the axes is different between vizzes. For example, when two bar charts appear next to each other, the bars in both charts might appear to be equivalent sizes. However, the axes might have very different ranges, making the charts misleading.

To help users understand the range of the axis, in 2023.3 and later, authors can use Dynamic Axis Ranges to set the minimum and maximum values of an axis range by using numeric parameters or date parameters. Then, as users navigate across vizzes, the axes update synchronously. This makes it easier for your users to analyze data across vizzes easily and accurately. And by limiting the range of the data, you can view a subset of data without filtering the underlying data or impacting the moving average of your data.

Dynamic Axis Ranges can also be used to extend or shorten the range of an axis without filtering out the underlying data. This is ideal for showing progress against a goal or showing a moving average.

## Supported field types

Dynamic Axis Ranges support any parameter that is compatible with the selected continuous axis, for example:

- Numeric parameters
- Temporal parameters (date or dateTime)

## Configure a dynamic axis range based on selection

Starting in Tableau 25.3, you can automatically update the axis range based on area selection, eliminating the need for separate parameter and parameter action workflows.

1. From a worksheet, right-click the axis and choose Edit Axis…
2. For the Range, choose Custom.
3. Expand the dropdown menus, choose Update on interaction for the start and end range points.
4. Close the dialog.
5. Return to your visualization and select an area on the viz to set the corresponding value for the chosen range point.  
      
    ![Edit axis dialog with option to set custom range to start and end based on interaction.](/tableau/current/en-us/public/desktop/en-us/Img/dynamic_axis_selection.png)

## Configure a dynamic axis range with an existing parameter

You can also configure your dynamic axis range by tying it to an existing parameter.

1. From a worksheet, [create a parameter](https://help.tableau.com/current/pro/desktop/en-us/parameters_create.htm) for your axis.
2. Right-click the axis, and choose Edit Axis.
3. For the Range, choose Custom. Then, select the parameter that you created for either the start or end axis extent.
4. Close the dialog box.
5. If you're using multiple sheets on a dashboard, repeat these steps for the axes across the different sheets.

![An animation that shows a parameter used to create a dynamic axis range, and then the animation shows how filtering is affected by dynamic ranges.](/tableau/current/en-us/public/desktop/en-us/Img/dynamic_axis_ranges.gif)

## Understand limitations and edge cases

Dynamic Axis Ranges aren't updated within [Stories](https://help.tableau.com/current/pro/desktop/en-us/stories.htm). If the parameter used for the axis is deleted, then the most recent parameter value remains as the axis extent. The next time you edit the axis, an error message will prompt you to choose a new parameter to be used.