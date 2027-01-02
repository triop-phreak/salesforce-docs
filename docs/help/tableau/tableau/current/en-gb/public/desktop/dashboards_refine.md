---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bed51dff1cb7bf77cc5e4986e22105775cf8b708b896b7fcbe808710d55b8fa2
title: Refine Your Dashboard
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/dashboards_refine.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/dashboards_refine.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7842ace8e668d38fb6112257937b65179586e214cae588886884d02c2f8f88f1
description: Refine a dashboard by checking placement, label readability, sizing, and image display.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Refine Your Dashboard

After you've created and laid out your dashboard, take a moment to step back and evaluate it. This topic lists some areas to check and refine.

## Is everything in the right place?

### Confirm placement

Make sure that the view with your key finding or main question spans or occupies the upper-left corner of your dashboard. In your views, the most important data should be on the X or Y axis and your less important data should be on colour, size, or shape.

![Arrow showing how to add navigation to a dashboard.](/tableau/current/en-gb/public/desktop/en-gb/Img/dashboard_placement.png)

### Check label orientation and readability

Important labels should be horizontal so that your viewers can easily read them.

![Two bar charts showing the same data about ridership at various transit stops, with vertical axis labels on one chart and horizontal axis labels on the other.](/tableau/current/en-gb/public/desktop/en-gb/Img/label_swap.png)

## Review sizing and layout

### Test your work and adjust sizing

Once you finish your dashboard, it's a best practice to test it and experience it as your users will. For example, will they be using Tableau Reader on a laptop to view your dashboard, will the dashboard be published on Tableau Server, or will it be embedded in a web application and viewed from a tablet?

After you test your dashboard, you'll probably find some things to change – sizing and how and where items are positioned are usually among them.

Tableau dashboards are set to a fixed default size that's intended to work well on a typical desktop. However, when you publish (to the web, in a blog, for a presentation, etc.) you may find yourself more limited.

You can specify the overall size of the dashboard using the settings under Size in the Dashboard area on the left. Select a new size using the drop-down menu.

![A menu for choosing a fixed or relative size.](/tableau/current/en-gb/public/desktop/en-gb/Img/sizing1.png)

- Automatic - The dashboard automatically resizes to fill the window it's displayed in.
- Fixed size - The dashboard always remains a specific size. If the dashboard is larger than the window the dashboard becomes scrollable.
- Range - The dashboard scales between minimum and maximum sizes that you specify, after which scroll bars or white space display.

### Customise image display (Tableau Desktop only)

When you add an Image object to a dashboard, you can customise how the image displays by selecting an option on the image's menu. For example, you can select whether to Fit Image, which scales the image to the size of image object on the dashboard.

By default, any high-resolution images that you use in a dashboard are displayed in standard resolution and will maintain the same size whether they're viewed on standard or Retina displays.

To take advantage of high-resolution images in a dashboard that are intended to be viewed on a Retina display, you can use the @2x naming convention:

1. Navigate to the high-resolution image on your computer with Retina display.
2. Rename your high-resolution image to include the @2x modifier by using <image-name>@2x<file-extension> format. For example, logo@2x.png.
3. In your workbook, click and drag an Image object onto your dashboard.
4. When you're prompted, select the image you just renamed using the @2x naming convention and then click Open.

Note: EMF image file formats are not compatible with Tableau Desktop on the Mac.

### Use a layout container

A layout container can create a smoother experience for your users by helping dashboard objects reposition and resize when one view is filtering another.

The image below shows how a dashboard behaves when two views are placed in a vertical layout container versus how they behave when they are not placed in a layout container. Notice how, in the dashboard that uses a layout container, the views adjust vertically as different filters are applied.

![Tableau Dashboard with and without a layout container.](/tableau/current/en-gb/public/desktop/en-gb/Img/layout_container2_with.gif)  
Click the image to replay it.

To add a layout container

1. Drag a horizontal or vertical layout container to the dashboard.
    
    ![Objects section of the Dashboard pane with the horizontal and vertical options highlighted.](/tableau/current/en-gb/public/desktop/en-gb/Img/layout_container1.png)
2. Add sheets and objects to the layout container. As you hover over the layout container, a blue box indicates that the object is being added to the flow of the layout container.
    
    ![Objects dragged onto a layout container in a viz.](/tableau/current/en-gb/public/desktop/en-gb/Img/layout_container2.png)
3. To position items evenly, choose Distribute Evenly from the layout container's shortcut menu:
    
    ![A dashboard container context menu with the option to distribute evenly highlighted.](/tableau/current/en-gb/public/desktop/en-gb/Img/dashboards_layout_container_evendistr.png)
    
    The Distribute Evenly command is only available for layout containers that you explicitly add to a dashboard. It's not available for layout containers that are automatically added when you add items.

### Buy space with a floating layout

Tableau uses a tiled layout by default in dashboards, which means that each view, legend, and object is arranged in a single-layer grid, similar to a tiled floor.

![Scatterplot with a tiled legend.](/tableau/current/en-gb/public/desktop/en-gb/Img/layout_container_float1.png)

If you want an item to overlap another, you can use a Floating layout for one or more items instead:

![Context menu for an item in a viz with the Floating option selected.](/tableau/current/en-gb/public/desktop/en-gb/Img/layout_container_float2.png)

![Context menu for a legend in a scatterplot expanded with the Floating option selected.](/tableau/current/en-gb/public/desktop/en-gb/Img/layout_container_float2_web.png)

Legends can sometimes be floated over other items instead of remaining tiled.

![Scatterplot with a floating legend.](/tableau/current/en-gb/public/desktop/en-gb/Img/layout_container_float3.png)

See [Size and Lay Out Your Dashboard](https://help.tableau.com/current/public/desktop/en-gb/dashboards_organize_floatingandtiled.htm) for more details.

Tableau Desktop only: If you create device layouts for a dashboard, use a Tiled layout. It will give you the most control over where objects appear. See [Create Dashboard Layouts for Different Device Types](https://help.tableau.com/current/public/desktop/en-gb/dashboards_dsd_create.htm) for steps.

## Highlight the essentials

### Show just what your users need

Legends, titles, captions, and filters can be helpful for your viewers. Make sure you give your users what they need and no more.

To change what's displayed for your users:

1. Select a view in the dashboard.
2. Click the drop-down menu in the upper-right corner of the selected view and select the items you want to show. For example, you can show the title, caption, legends, and a variety of filters.
    
    ![A dropdown menu with options for showing different elements on a map, including title, caption and legend.](/tableau/current/en-gb/public/desktop/en-gb/Img/organizing1.png)
    
    Alternatively, you can right-click an item in the Layout section of the Dashboard pane to access all of these same commands.
    
    ![A dropdown menu with options for sheets, titles, captions, legends, filters, highlighters, parameters, page controls, toolbars and using as a filter.](/tableau/current/en-gb/public/desktop/en-gb/Img/organizing4.png)

**Note:** Filters are only available for the fields used in the original view.

### Eliminate clutter

In general, you should try to use no more than two colour palettes in a single dashboard, and ideally, just one palette if your data is quantitative. Remove unnecessary text, lines, or shading that don't provide actionable information for your viewers. Make sure every legend you provide is really needed, remembering to take into account the final, published size of your dashboard.

![A cluttered visualisation.](/tableau/current/en-gb/public/desktop/en-gb/Img/declutter.gif)  
Click the image to replay it.