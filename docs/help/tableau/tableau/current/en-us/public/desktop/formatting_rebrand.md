---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 185fff06dc0df719ec5664cece46b681b463f9fc425574a64f000bfbc7b3d258
title: Rebrand a Dashboard
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/formatting_rebrand.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/formatting_rebrand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 676b59293201514ea0c4dff82fe5d1b0393d4c275b27582fa8f5600d2f3691d7
description: Rebrand a dashboard by changing fonts, mark colors, tooltips, and adding a logo.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Rebrand a Dashboard

Tableau Desktop builds visual best practices into its default formatting settings so that your visualizations look great from the start. But you might want to change formatting settings for a dashboard—for example, to align them with your organization's brand.

This article steps you through a dashboard rebranding process for a fictitious organization called Citywide Bike Share. Its brand includes turquoise, orange, and gray for its colors and Century Gothic for its font. The overall look is light and uncluttered and, of course, it's all about bikes!

<table style="width: 100%;">
                    <tbody>
                        <tr>
                            <th style="text-align: left;">Before</th>
                            <th style="text-align: left;">After</th>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/formatting_rebrand_before.png" alt="A map, bar charts, and a line chart illustrating the behavior of Chicago bike share customers.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/formatting_rebrand_after.png" alt="A dialog box for editing major and minor tick marks.">
                            </td>
                        </tr>
                    </tbody>
                </table>

## Change the fonts and font color of your titles

Fonts and colors are usually an important part of an organization's brand. The quickest way to make a fast, large-scale change to all the titles in your dashboard is to change them at the workbook level. A workbook is the largest possible container for formatting settings.

1. Click Format > Workbook.
2. Make your changes under Fonts, in the Format Workbook pane.
    
    Here we've changed the font to Century Gothic and the font color to turquoise. We've chosen to change every title in the workbook, but you could also change the look of individual titles.
    
    ![A reformatted map, bar charts, and a line chart illustrating the behavior of Chicago bike share customers.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_rebrand1.png)
    
    If the font you want to use doesn't exist in Tableau by default, you can add it. See [Use Custom Fonts](https://help.tableau.com/current/public/desktop/en-us/formatting_create_custom_fonts.htm) for details.

## Change the marks colors

Marks represent data in a view. In this rebranding scenario, the marks show bike share locations. Changing marks colors is another way to communicate your organization's brand to your audience. For certain types of marks, you can also add and format halos, which is a colored ring around a mark.

1. Go a view on your dashboard and click Go to Sheet from the view's shortcut menu.
2. In the view, click Color on the Marks card.
3. Make your new color selection.
    
    Here we've changed the marks in the Chicago Ride Share map to use gray with a turquoise halo:
    
    ![A reformatted map, bar charts, and a line chart illustrating the behavior of Chicago bike share customers.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_rebrand2.png)
4. Repeat the above steps for every view in your dashboard.

If a color you want to use isn't available, you can create your own custom palette. See [Create Custom Color Palettes](https://help.tableau.com/current/public/desktop/en-us/formatting_create_custom_colors.htm) for details. For example, here we've changed the colors in the bar chart by created a custom diverging palette.

![A reformatted map, bar charts, and a line chart illustrating the behavior of Chicago bike share customers showing the diverging color dialog box.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_rebrand3.png)

Now, with just a few changes to fonts and marks colors, the dashboard branding is already taking shape.

![A reformatted map, bar charts, and a line chart illustrating the behavior of Chicago bike share customers.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_rebrand4.png)

## Customize your tooltips

Tooltips appear when you hover the mouse pointer over a mark. Tooltips appear by default for most views. They're a great way to reinforce your brand and tell a better story.

Here's what the map tooltips looked like by default:

![A reformatted map and tooltip with a different color scheme applied.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_rebrand6.png)

1. Go to the view's worksheet and click Worksheet > Tooltip.
2. Confirm that the tooltip has the details you want to display. You can change fonts, order, wording, alignment, and color.
    
    For this rebranding scenario, we reduced the number of items displayed in the tooltip so that it's easier for users to quickly see what they're most interested in. We also reworded a few items and added the color orange as a contrasting, brand-appropriate color:
    
    ![Two Edit Tooltip dialog boxes formatted differently.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_rebrand5.png)
    
    Here's what the map tooltips look like now:
    
    ![A reformatted map and tooltip with a different color scheme applied.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_rebrand7.png)

## Add an image or logo

Adding your own images can also be a way to bring your organization's brand into a workbook. For example, you can import a logo and use it at the top of your dashboard instead of displaying the default dashboard title.

To remove the title and add an image:

1. In the Dashboard pane, stop displaying the dashboard title by clearing the Show dashboard title check box in the lower left corner.
    
    ![Objects pane with option to Show dashboard title unchecked.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_rebrand10.png)
2. Drag the Image object to the area where you want to display your logo. You may also need to adjust or remove other dashboard objects.
    
    ![Drag an image onto a dashboard.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_rebrand13.gif)  
    Click the image to replay it.
    
    Here's our final, rebranded workbook:
    
    ![A reformatted map, bar charts, and a line chart illustrating the behavior of Chicago bike share customers.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_rebrand14.png)