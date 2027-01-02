---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f82069dcff0c2a7af27d99559498d463c8edc5f94ae9c896e983d39a87d9c692
title: Rebrand a Dashboard
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/formatting_rebrand.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/formatting_rebrand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b351a4cb006da8d609b1c1d77d76d597aa9deac9c9328243d6767e8bf0fc600
description: Rebrand a dashboard by changing fonts, mark colors, tooltips, and adding a logo.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Rebrand a Dashboard

Tableau Desktop builds visual best practices into its default formatting settings so that your visualisations look great from the start. But you might want to change formatting settings for a dashboard – for example, to align them with your organisation's brand.

This article steps you through a dashboard rebranding process for a fictitious organisation called Citywide Bike Share. Its brand includes turquoise, orange and grey for its colours and Century Gothic for its font. The overall look is light and uncluttered and, of course, it's all about bikes!

<table style="width: 100%;"><tbody><tr><th style="text-align: left;">Before</th><th style="text-align: left;">After</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/en-gb/Img/formatting_rebrand_before.png" alt="A map, bar charts and a line chart illustrating the behaviour of Chicago bike share customers."></td><td><img src="https://help.tableau.com/current/public/desktop/en-gb/Img/formatting_rebrand_after.png" alt="A dialog box for editing major and minor tick marks."></td></tr></tbody></table>

## Change the fonts and font colour of your titles

Fonts and colours are usually an important part of an organisation's brand. The quickest way to make a fast, large-scale change to all the titles in your dashboard is to change them at the workbook level. A workbook is the largest possible container for formatting settings.

1. Click Format > Workbook.
2. Make your changes under Fonts, in the Format Workbook pane.
    
    Here we've changed the font to Century Gothic and the font colour to turquoise. We've chosen to change every title in the workbook, but you could also change the look of individual titles.
    
    ![A reformatted map, bar charts and a line chart illustrating the behaviour of Chicago bike share customers.](/tableau/current/en-gb/public/desktop/en-gb/Img/formatting_rebrand1.png)
    
    If the font you want to use doesn't exist in Tableau by default, you can add it. See [Use Custom Fonts](https://help.tableau.com/current/public/desktop/en-gb/formatting_create_custom_fonts.htm) for details.

## Change the marks colours

Marks represent data in a view. In this rebranding scenario, the marks show bike share locations. Changing marks colours is another way to communicate your organisation's brand to your audience. For certain types of marks, you can also add and format halos, which is a coloured ring around a mark.

1. Go a view on your dashboard and click Go to Sheet from the view's shortcut menu.
2. In the view, click Colour on the Marks card.
3. Make your new colour selection.
    
    Here we've changed the marks in the Chicago Ride Share map to use grey with a turquoise halo:
    
    ![A reformatted map, bar charts and a line chart illustrating the behaviour of Chicago bike share customers.](/tableau/current/en-gb/public/desktop/en-gb/Img/formatting_rebrand2.png)
4. Repeat the above steps for every view in your dashboard.

If a colour you want to use isn't available, you can create your own custom palette. See [Create Custom Colour Palettes](https://help.tableau.com/current/public/desktop/en-gb/formatting_create_custom_colors.htm) for details. For example, here we've changed the colours in the bar chart by created a custom diverging palette.

![A reformatted map, bar charts and a line chart illustrating the behaviour of Chicago bike share customers showing the diverging colour dialog box.](/tableau/current/en-gb/public/desktop/en-gb/Img/formatting_rebrand3.png)

Now, with just a few changes to fonts and marks colours, the dashboard branding is already taking shape.

![A reformatted map, bar charts and a line chart illustrating the behaviour of Chicago bike share customers.](/tableau/current/en-gb/public/desktop/en-gb/Img/formatting_rebrand4.png)

## Customise your tooltips

Tooltips appear when you hover the mouse pointer over a mark. Tooltips appear by default for most views. They're a great way to reinforce your brand and tell a better story.

Here's what the map tooltips looked like by default:

![A reformatted map and tooltip with a different colour scheme applied.](/tableau/current/en-gb/public/desktop/en-gb/Img/formatting_rebrand6.png)

1. Go to the view's worksheet and click Worksheet > Tooltip.
2. Confirm that the tooltip has the details you want to display. You can change fonts, order, wording, alignment and colour.
    
    For this rebranding scenario, we reduced the number of items displayed in the tooltip so that it's easier for users to quickly see what they're most interested in. We also reworded a few items and added the colour orange as a contrasting, brand-appropriate colour:
    
    ![Two Edit Tooltip dialog boxes formatted differently.](/tableau/current/en-gb/public/desktop/en-gb/Img/formatting_rebrand5.png)
    
    Here's what the map tooltips look like now:
    
    ![A reformatted map and tooltip with a different colour scheme applied.](/tableau/current/en-gb/public/desktop/en-gb/Img/formatting_rebrand7.png)

## Add an image or logo

Adding your own images can also be a way to bring your organisation's brand into a workbook. For example, you can import a logo and use it at the top of your dashboard instead of displaying the default dashboard title.

To remove the title and add an image:

1. In the Dashboard pane, stop displaying the dashboard title by clearing the Show dashboard title tick box in the lower left corner.
    
    ![Objects pane with option to Show dashboard title unticked.](/tableau/current/en-gb/public/desktop/en-gb/Img/formatting_rebrand10.png)
2. Drag the Image object to the area where you want to display your logo. You may also need to adjust or remove other dashboard objects.
    
    ![Drag an image onto a dashboard.](/tableau/current/en-gb/public/desktop/en-gb/Img/formatting_rebrand13.gif)  
    Click the image to replay it.
    
    Here's our final, rebranded workbook:
    
    ![A reformatted map, bar charts and a line chart illustrating the behaviour of Chicago bike share customers.](/tableau/current/en-gb/public/desktop/en-gb/Img/formatting_rebrand14.png)