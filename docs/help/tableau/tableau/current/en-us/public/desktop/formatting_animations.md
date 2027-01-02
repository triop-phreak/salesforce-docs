---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c205f7fbfc5abf6f3e2ad05a4e7193a457844651ba8b947491819a2a35df9931
title: Format Animations
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/formatting_animations.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/formatting_animations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e8b454bbc5240039258ba13162011d783226b4ca7b06e8ea7fba237530b6427f
description: Format animations to highlight changing patterns and transitions in visualizations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Format Animations

Animate visualizations to better highlight changing patterns in your data, reveal spikes and outliers, and see how data points cluster and separate.

Animations visually transition between filter, sort, and zoom settings, different pages, and changes to filter, parameter, and set actions. As visualizations animate in response to these changes, viewers can more clearly see how data differs, helping them make better informed decisions.

## Understanding simultaneous and sequential animations

When you author animations, you can choose between two different styles: simultaneous or sequential. Here are examples of each type.

### Simultaneous animations

The default simultaneous animations are faster and work well when showing value changes in simpler charts and dashboards.

![A Tableau animation.](/tableau/current/en-us/public/desktop/en-us/Img/animations.gif)  
Click the image above to replay the animation.

### Sequential animations

Sequential animations take more time but make complex changes clearer by presenting them step-by-step.

![A sequential animation.](/tableau/current/en-us/public/desktop/en-us/Img/animations_sequential.gif)  
Click the image above to replay the animation.

## Animate visualizations in a workbook

When you create a new workbook, Tableau enables animations for your viz by default. You can turn animations on or off at the user and workbook level.  

1. Choose Format > Animations.
2. If you want to animate every sheet, under Workbook Default, click On. Then do the following:
    - For Duration, choose a preset, or specify a custom duration of up to 10 seconds.
    - For Style, choose Simultaneous to play all animations at once or Sequential to fade out marks, move and sort them, and then fade them in.
3. To override workbook defaults for a particular sheet, change the settings under Selected Sheet.
    
    **Note:** In the Selected Sheet section, “(Default)” indicates a setting that automatically reflects the related Workbook Default setting.
    
    ![Animations pane with options to configure animations at the workbook or sheet level.](/tableau/current/en-us/public/desktop/en-us/Img/animations_pane.png)

To replay an animation, click the Replay button in the toolbar. From the Replay button, you can also choose the speed at which the animation replays: actual speed, 2x speed, or 1/2 speed.

![Replay button dropdown menu for choosing replay speed](/tableau/current/en-us/public/desktop/en-us/Img/replay_speed.png)

## Reset animation settings for a workbook

You can reset animations to return an entire workbook to the default animation settings. Be aware that this turns animations off by default.

1. Choose Format > Animations.
2. In the middle of the Animations pane, click Reset All Sheets.

## Completely disable all animations

When you create a new workbook, animations are enabled by default. If you find animations distracting while viewing vizzes, you can completely disable them so they never play. (This isn't a system-wide setting; each user needs to apply it separately.)

- In Tableau Desktop, choose Help > Settings and Performance, and deselect Enable Animations.
- In Tableau Cloud or Tableau Server, click your profile image or initials in the top right corner of the browser, and choose My Account Settings. Then scroll down to the bottom of the page, deselect Enable animations, and click Save Changes.

**Note:** When animations are disabled, you can still choose Format > Animations in authoring mode and adjust settings—but they will have no effect.

## Format decimals for axes animations

If the number of decimal places for a measure is set to the default, then the number of decimals shown during the axis animation might fluctuate during the axes animation. To avoid this, format the number of decimal places displayed for a measure. For more information, see [Format Numbers and Null Values](https://help.tableau.com/current/pro/desktop/en-us/formatting_specific_numbers.htm).

## Why animations won't play

### Server rendering

Animations won't play if a viz is server-rendered. To ensure that vizzes render on a client computer or mobile device, use these techniques:

- If you're a viz author, [reduce viz complexity](https://help.tableau.com/current/pro/desktop/en-us/perf_visualization.htm).
- If you're a Tableau Server administrator, [increase the complexity threshold for client-side rendering](https://help.tableau.com/current/server/en-us/browser_rendering.htm).

**Note:** On computers with lower processing power, animations may appear choppy, but users can continue to interact with vizzes without any delays in responsiveness.

### Unsupported browsers and features

Animations are supported by all web browsers except Internet Explorer.

The following Tableau features don't animate:

- Maps, polygons, and density marks in web browsers
- Pie and text marks
- Headers
- Forecasts, trends, and reference lines
- Page history trails (If a viz includes these, turn off animations to avoid unexpected behavior.)