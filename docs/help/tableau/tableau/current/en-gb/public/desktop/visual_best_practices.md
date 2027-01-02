---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9b8b924aa2c70b66a9eeef1e06a19401f0f5d3bd140e5704527b929c3db9d00
title: Visual Best Practices
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/visual_best_practices.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/visual_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c24b3b03718a93837834e8873d053e53b532f7c2256452f6dc9527b3326d8aab
description: Apply visual best practices for fonts, colors, and layout in Tableau.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Visual Best Practices

The fonts, colours, shading, alignment, borders, and grid lines in your visualisation are important parts of both your analysis and the story you're telling. Tableau products are designed so that you can create great-looking visualisations that use visual best practices by default, freeing you from the need to think about things like fonts and colours – unless you want to.

If you do want to customise, you can control the look of almost everything you see on a worksheet. This article outlines visual best practices and tips to keep in mind while you customise, from ideal workflow to how to get the most out of tooltips.

## Format from largest to smallest

As you change the look and feel of your work, use a biggest-to-smallest workflow. Start by formatting fonts and titles at the workbook level, then move on to the worksheet level. Save formatting the individual parts of a view for last. A workbook is the largest possible container for formatting changes, and making changes at the workbook level first will save you time.

![Formatting path from navigation toolbar to Format Workbook menu.](/tableau/current/en-gb/public/desktop/en-gb/Img/format_workbook1.png)

See [Format at the Workbook Level](https://help.tableau.com/current/public/desktop/en-gb/formatting_workbook.htm), [Format at the Worksheet Level](https://help.tableau.com/current/public/desktop/en-gb/formatting_worksheet.htm) and [Format Text and Numbers](https://help.tableau.com/current/public/desktop/en-gb/formatting_specific.htm) for details.

## Change colour with purpose

If you want to change the colours used by your visualisation, Tableau makes it easy: just click the Colour card, then Edit Colours. For example, you might want to emphasise a key finding. You can use neutral colours with a single, bright colour to highlight what you want your viewers to pay attention to. If you want to match your company's brand, you can create a custom palette. See [Create Custom Colour Palettes](https://help.tableau.com/current/public/desktop/en-gb/formatting_create_custom_colors.htm) for steps.

When you change colours, keep the following best practices in mind.

#### Discrete fields and categorical palettes

Discrete fields are those in which the values of the field are unique. One example of this is customer names. Tableau automatically associates discrete fields with _categorical_ palettes, which have colours that are designed to be distinct from one another yet also work well together in the visualisation as a whole.

![The Edit Colours window enables you to select data items and apply a colour palette. The colour purple is selected.](/tableau/current/en-gb/public/desktop/en-gb/Img/color4.png)

#### Change colours for individual fields

After you've selected a categorical palette, you can manually change the colours associated with specific fields.

1. From the Edit Colours dialog, double-click (Control-Click on Mac) any of the fields in the Select Data Item panel.
2. The colour palette for your operating system opens, allowing you to define a new colour for the item selected.

#### Continuous fields and quantitative palettes

With continuous fields, the field's values are part of a whole (such as sales over time). Tableau automatically associates these fields with _quantitative_ palettes, in which colours appear on a continuum or range. If the field's values are positive, a single-colour range is best:

![Sum of sales legend item shows blue colour range that progresses from light blue on the low end starting at $545 to dark blue on the high end ending at $105,643.](/tableau/current/en-gb/public/desktop/en-gb/Img/color5.png)

If there are both positive and negative values, choose a two-colour range:

![Edit Colours for the Profit measure window with an Automatic colour palette selected.](/tableau/current/en-gb/public/desktop/en-gb/Img/color6.png)

## Limit colours

Colour used correctly can enhance analysis. Too many colours can result in visual overload for your users and impede analysis. In the view below, the stacked bars represent cell phone subscriptions and the trend line is internet usage over time. In the first image, Years is on the Colours shelf. Notice how hard it is to pick out the trend line among all the other colours and how easy it is to spot the trend line in the second image, where there are only two colours.

![Dashboard has too many values on colours.](/tableau/current/en-gb/public/desktop/en-gb/Img/dashboard_best_practice2.gif)  
Click the image to replay it.

## Use fonts that optimise online readability  

The fonts in the Tableau typeface were designed to be paired with data visualisations and are optimised for legibility at small sizes. Tableau visualisations use them by default.

![A menu showing different fonts available to choose in the Font menu, with the Tableau font family highlighted.](/tableau/current/en-gb/public/desktop/en-gb/Img/format_font_best_practices.png)

If you need to use a different font, choose one that optimises readability online, such as the following:

- Arial
- Trebuchet MS
- Verdana
- Times New Roman
- Lucida sans

## Reinforce your story with tooltips  

People looking at your dashboard will intuitively use their mouse to explore marks, and this makes tooltips appear. Tooltips appear by default for most views, and they are a great way to reinforce your data story. You can customise your tooltips by clicking Worksheet > Tooltip.

For example, here's a tooltip for a view on pageviews for a web site:

![Tooltip on a line graph.](/tableau/current/en-gb/public/desktop/en-gb/Img/tooltip_best_practice1.jpg)

Here's an example of how the above tooltip could be rewritten and formatted to highlight what's important to the people looking at this view:

![Tooltip on a line graph.](/tableau/current/en-gb/public/desktop/en-gb/Img/tooltip_best_practice2.jpg)

You can also rewrite your tooltips to tell a mini-story. For example, here's a tooltip about the number of oil rigs in Italy.

![Tooltip on a line graph.](/tableau/current/en-gb/public/desktop/en-gb/Img/tooltip_best_practice3.jpg)

In the following example, the tooltip is rewritten as a sentence, and key elements are made bold to draw the viewer's attention.

![Tooltip on a line graph.](/tableau/current/en-gb/public/desktop/en-gb/Img/tooltip_best_practice4.jpg)

## Consider your axes

By default, an axis range in Tableau automatically adjusts based on the data in your visualisation. Filtering and other actions can change the axis range. If you are trying to create a specific comparison between two views, changing axes ranges can make analysis difficult for your users. If this is the case, you can set your axes to a specific, fixed range. For steps on how to do this, see [Examples: Use Different Axis Ranges (Uniform, Independent, Fixed)](https://help.tableau.com/current/public/desktop/en-gb/formatting_editaxes.htm#Examples).

If you're working with data that has a very large range, a fixed axis may not be practical. If this is the case, add grid lines to your visualisation. Grid lines can help your users stay oriented when the axis automatically adjusts. See [Format lines](https://help.tableau.com/current/public/desktop/en-gb/formatting_worksheet.htm#Format_lines_) for more information.