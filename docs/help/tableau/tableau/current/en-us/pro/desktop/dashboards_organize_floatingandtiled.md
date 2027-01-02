---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ea233b1dd67969c22ebfb38e1496c2d9a02a447ca1406e93493bbad62328974
title: Size and Lay Out Your Dashboard
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/dashboards_organize_floatingandtiled.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/dashboards_organize_floatingandtiled.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a2e8f13d0349a5def6ea0500ad5706cdba9b3e1ac90a311107787077969547bb
description: Size and lay out a dashboard using fixed sizing and floating or tiled layout containers.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Size and Lay Out Your Dashboard

After you create a dashboard, you can resize and reorganize it to work better for your users.

To learn more about styling options for your dashboard objects, see [Format Dashboard Objects.](https://help.tableau.com/current/pro/desktop/en-us/Formatting_Dashboard_Objects.htm)

## Control overall dashboard size

A best practice is to start with setting the size so any layout work starts at the correct size.

### Dashboard size options

<table>
                    <colgroup><col style="width: 20%;">
                    <col style="width: 80%;">
                    </colgroup><tbody>
                        <tr>
                            <td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;">
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/dashboard_sizing_fixedsize.jpg" alt="Dashboard setting to fix the container size.">
                                
                            </td>
                            <td style="text-align: center;">
                                <p style="text-align: left; vertical-align: middle"><strong>Fixed size (default)</strong>: The dashboard remains
the same size, regardless of the size of the window used to display it. If the dashboard is larger than the window, it
becomes scrollable. You can pick from a preset size or specify a custom size. </p>
                                <p style="text-align: left;">Fixed size dashboards let you specify the exact location and position of the content on the dashboard, which can be useful if there are floating objects. </p>
                                <p style="text-align: left;">Published dashboards that use a fixed size can load faster  because they're more likely to use a cached version on the server. For other performance tips, see <a href="https://help.tableau.com/current/pro/desktop/en-us/performance_tips.htm" class="xref">Optimize Workbook Performance</a>.</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;">
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/dashboard_sizing_range.jpg" alt="Dashboard container sizing range.">
                                
                            </td>
                            <td style="vertical-align: middle">
                                <p><strong>Range</strong>: The dashboard scales between the minimum and maximum sizes that you specify. If the window used to display the dashboard is smaller than the minimum size, scroll bars are displayed. If it's larger than the maximum size, white space is displayed.</p>
                                <p>Use this setting when you're designing for two different display sizes that need the same content and have similar shapes—such as  small- and medium-sized browser windows. Range also works well for mobile dashboards with vertical layouts. (The width is allowed to change  for different mobile device widths, but the height is fixed for vertical scrolling.) </p>
                            </td>
                        </tr>
                        <tr>
                            <td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;">
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/dashboard_sizing_automatic_115x112.jpg" style="width: 115;height: 112;" alt="Dashboard setting to automatically resize to fill the window.">
                                
                            </td>
                            <td style="vertical-align: middle">
                                <p><strong>Automatic</strong>: The dashboard automatically resizes to fill the window used to display it.</p>
                                <p>Use this setting if you want Tableau to take care of any resizing. For best results, use a tiled (rather than floating) dashboard layout.&nbsp;Automatic sizing can lead to unpredictable results on different screens, so use this setting with caution if you don't know where the dashboard will be consumed. </p>
                                <p>Dashboards with variable sizes must be freshly rendered for every browser request, which can have a performance impact. </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

**Tip:** If you use Tableau Desktop, see [Create Dashboard Layouts for Different Device Types](https://help.tableau.com/current/pro/desktop/en-us/dashboards_dsd_create.htm) to create unique layouts optimized for desktop computers, tablets, and phones. In addition to adapting to different screen sizes, each device layout can contain different items.

### Set overall dashboard size

- Under Size on the Dashboard pane, select the dashboard's dimensions (such as Desktop Browser) or sizing behavior (such as Fixed size).
    
    ![Options to resize width and height of your desktop browser.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_resize1.png)

## Group items using layout containers

Layout containers let you group related dashboard items together so you can quickly position them. As you change the size and placement of items inside a container, other container items automatically adjust. Layout containers can also be used for formatting.

### Layout container types

A horizontal layout container resizes the width of the views and objects it contains; a vertical layout container adjusts height.

<table>
                    <colgroup><col style="width: 50%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p><b>Horizontal layout container</b>
                                </p>
                                <p>The two views are arranged in a horizontal layout container. <br><img src="https://help.tableau.com/current/pro/desktop/en-us/Img/dashboard_layout_containers_horizontal.jpg" alt="Horizontal dashboard layout containters."></p>
                            </td>
                            <td>
                                <p><b>Vertical layout container</b>
                                </p>
                                <p>The three views are stacked in a vertical layout container. <br><img src="https://help.tableau.com/current/pro/desktop/en-us/Img/dashboard_layout_containers_vertical.jpg" alt="Vertical dashboard layout containers."></p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### Add a layout container

1. Under Objects on the Dashboard pane, select Horizontal or Vertical.
2. Drag the container to the dashboard.
    
    ![Objects section of the Dashboard pane with the horizontal and vertical options highlighted.](/tableau/current/en-us/pro/desktop/en-us/Img/layout_container1.png)
3. Add views and objects to the layout container.
    
    ![Objects dragged onto a layout container in a viz.](/tableau/current/en-us/pro/desktop/en-us/Img/layout_container2_494x662.png)

### Evenly distribute a layout container's items

1. Select the layout container. If you have trouble making the selection, select an individual item within the container and choose Select Container from its shortcut menu.
2. With the layout container selected, choose Distribute Evenly from its shortcut menu:
    
    ![A dashboard container context menu with option to distribute evenly highlighted.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboards_layout_container_evendistr.png)
    
    Items that are already within the layout container arrange themselves evenly; any items you add do the same.

### Automatically resize sheets in layout containers

If you add multiple sheets with related data to a layout container, whenever marks are selected in one sheet, you can automatically resize related sheets.

In this example, when a mark is selected in the map, the bar chart updates to display profit and sales for that mark. When no marks are selected in the map, it automatically expands to fill the layout container.

<table>
                    <colgroup><col style="width: 50%;">
                    <col style="width: 50%;">
                    </colgroup><tbody>
                        <tr>
                            <td style="font-weight: bold;">With mark selected</td>
                            <td style="font-weight: bold;">Without a selection</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/layout_container_qs4.png" alt="Selected mark in a map and a bar chart that displays profit and sales for the selected mark.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/layout_container_qs5.png" alt="Map with no selected marks automatically fills the layout container.">
                            </td>
                        </tr>
                    </tbody>
                </table>

1. Add multiple sheets with related data to a layout container.
2. From the drop-down menu of the sheet you want to expand, choose Use as Filter.
    
    ![Context menu for a sheet with the option to Use as Filter selected.](/tableau/current/en-us/pro/desktop/en-us/Img/layout_container_qs3.png)
3. Choose Dashboard > Actions, and double-click the generated filter you created.
4. In the Target Sheets section of the Edit Filter Action dialog box, select the other sheets in the layout container.
5. To control how target sheets resize when no marks are selected in the source sheet, select one of the following:
    
    - Show all values returns target sheets to their original size, showing all data.
    - Exclude all values collapses target sheets under their titles, hiding all data.

### Remove a layout container to independently edit items it contains

1. Select the container either on the dashboard or in the Item hierarchy area of the Layout pane.
2. From the drop-down menu at the top of the container, select Remove Container.

## Tile or float dashboard items

### Tiled vs. floating layouts

Each object, layout container, and view that you place on a dashboard is either tiled (the default) or floating.

<table>
                    <colgroup><col style="width: 50%;">
                    <col style="width: 50%;">
                    </colgroup><tbody>
                        <tr>
                            <td><b>Tiled layout</b>
                            </td>
                            <td><b>Floating layout</b>
                            </td>
                        </tr>
                        <tr>
                            <td>
                        Tiled items don't overlap; they become part of a single-layer grid that resizes based on the overall dashboard size.
                    </td>
                            <td>
                        Floating items can be layered over other objects. In the example below, a map floats over tiled views.
                    </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/dashboard_layout_tiled.jpg" alt="Tiled dashboard layout containers.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/dashboard_layout_floating.jpg" alt="Floating dashboard layout containers.">
                            </td>
                        </tr>
                        <tr>
                            <td>&nbsp;
                    </td>
                            <td>For best results, give floating objects and views a fixed size and position on a fixed size dashboard.</td>
                        </tr>
                    </tbody>
                </table>

### Float or tile a new item

1. Under Objects in the Dashboard pane, click the layout option you want to use: Floating or Tiled.
    
    ![Menu options for Tiled or Floating layouts.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboards_organize_switch2.png)
2. Drag the view or object onto the dashboard on the right.

**Tip**: You can also assign a floating layout to an item by holding down **Shift** on your keyboard as you drag it onto the dashboard.

### Switch an existing item from tiled to floating

1. Select the item in the dashboard.
2. In the item's shortcut menu, select Floating:
    
    ![A dropdown menu displays the Floating option.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboards_organize_switch1.png)

## Size, position, reorder, and rename individual dashboard items

### Set an item's size and position

If you want a high degree of control over the placement, choose Fixed size then set each item's size and position using the Layout pane.

1. Select the dashboard item you want to position and size. In the Layout pane, the item's name appears under Selected item.
    
    ![A Layout dialog to set the position of a selected item.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboards_organize_position.png)
    
    **Tip:** To quickly switch between the Dashboard and Layout panes, press the T key.
2. Define the item's position **x** and **y** position in pixels as an offset from the top-left corner of the dashboard. For example, to place an object in the top-left corner of the dashboard, specify x = 0 and y = 0.
    
    The values you enter can be positive or negative but must be whole numbers.
3. To resize an item, click and drag it in the dashboard. You can also use the settings under Size.
4. To hide the title of the item you've selected, clear the Show title check box. (The similar Show dashboard title check box on the Dashboard pane controls the overall dashboard title.)

**Tip:** To quickly position floating items, press arrow keys to move 1 pixel, or Shift+arrow keys to move 10 pixels. To quickly resize items, add Alt (Windows) or Option (macOS) to these shortcuts.

### Align items with a grid

To present a visually consistent design, arrange and size dashboard items over a grid.

![Dashboard settings to align items with a grid.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_grid.png)

1. Choose Dashboard > Show Grid.
2. To change the grid size, choose Dashboard > Grid Options.

**Tip:** To quickly switch the grid on and off, press the G key.

### Reorder objects

The Item hierarchy area on the Layout pane lets you quickly change how objects are layered and grouped on your dashboard. Items at the top of the list appear in the front, while items at the bottom appear in back.

#### Reorder any object in Tableau Cloud or Tableau Server

In Tableau Cloud and Tableau Server, you can reorder both tiled and floating objects in the hierarchy. You can also drag items both within their current containers, and into other containers at any level. This lets you nest items with more flexibility than editing on the canvas, which limits you to placing objects in the innermost container.

![Reorder both tiled and floating objects in the hierarchy.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_drag_hierarchy.gif)

#### Reorder floating objects in Tableau Desktop

In Tableau Desktop, you can drag floating items at the top level of the hierarchy to change how they layer over each other.

![A dropdown menu displays the option to select a tiled layout.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboards_organize_layout.png)

### Rename items

To better distinguish between dashboard items, you can rename them.

In the Item hierarchy area of the Layout pane, right-click an item, and choose Rename Dashboard Item. On the dashboard itself, this command is also available from the drop-down menu for each object.

![Context menu for dashboard container highlighting option to rename Dashboard Item.](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_rename_item.png)

## Visually integrate elements with transparency

Transparent elements create a seamless visual look for your dashboards, revealing underlying objects and images.

**Tip:** To create a background image that shows through floating transparent elements, add an image object as the only tiled item. [Fixed-size dashboards](#Dashboard_Size_Options) ensure that the floating elements maintain a consistent visual relationship with the image, regardless of screen size.

![A dashboard background image that shows through floating transparent elements,](/tableau/current/en-us/pro/desktop/en-us/Img/dashboard_transparent_sheet.png)

### Make worksheet backgrounds transparent

1. In your dashboard, select the sheet.
2. Choose Format > Shading, click the Worksheet menu, and choose None for the background color.
    
    If the sheet appears opaque, change the background color to None for the underlying dashboard, object, or layout container. You can quickly adjust these items on the Layout tab for the dashboard.
3. To smoothly integrate the transparent sheet with other dashboard items, choose Format > Borders and Format > Lines, and either remove borders and lines or change their colors.

#### More steps for transparent maps

1. Choose Format > Shading, click the Pane menu, and choose None for the color.
2. Choose Map > Map Layers, and deselect the opaque Base layer. Then, to make transparent maps more distinct when zoomed out, select the Coastline layer.
    
    Depending on the map style, you may also need to experiment with turning other layers on or off.

#### Make a sheet partially transparent

1. In the Layout pane for the dashboard, select the sheet.
2. Click the Background color, and set the color and opacity.

### Float transparent legends, filters, highlighters, and parameters

To visually connect filters, parameters, and highlighters to related data, float these items, which are transparent by default. Text always remains fully opaque, maintaining legibility.

![A fitler box with a transparent background.](/tableau/current/en-us/pro/desktop/en-us/Img/format_transparent_example.png)

If a floating object continues to display a color, check these object- and worksheet-level settings:

- Select the object, and on the Layout tab, click the Background color, and choose None.
- Click the Format menu, and then choose Legends, Filters, Highlighters, or Parameters. Then, in the Format pane at left, choose Shading > None.
    
    ![Formatting options for Background color.](/tableau/current/en-us/pro/desktop/en-us/Img/format_transparent_shading.png)

For more information, see [Format at the Worksheet Level](https://help.tableau.com/current/pro/desktop/en-us/formatting_worksheet.htm).

## Other articles in this section