---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5dd48a689365ce74b9f9a3cac6558daa363d15960acb048432751da279431d45
title: Author Visualizations with Assistive Technologies
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/accessible_viz_authoring.md
canonical_url: https://help.tableau.com/current/online/en-us/accessible_viz_authoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb6b9d037942b7bf2e5efbfc307bc2f5f2e8567dbb2caaefa1eda8cdcc5e2700
description: Author and edit Tableau visualizations using only a keyboard with assistive technologies and screen readers.
---
[Skip to main content](#main-content)

# Author Visualizations with Assistive Technologies

Starting in Tableau 2026.1, you can author and edit visualizations on Tableau Cloud and Tableau Public using only a keyboard. This keyboard-only functionality allows users to create content without a mouse, offering a consistent experience for those who use screen readers or prefer keyboard navigation. Tableau provides announcements as you navigate, ensuring you understand which part of the interface is in focus.

## Build a view using your keyboard

You can navigate the Data pane, add fields to the visualization, and rearrange items on shelves using standard keyboard strokes.

### Add fields to the worksheet from the Data pane

1. Use the Tab key to move focus to the Data pane.
2. Use the Up and Down Arrow keys to move through the list of fields.
3. To select or unselect a field, press the Spacebar. To select a field and open its context menu, press Enter.

Using the context menu gives you the ability to place the field exactly where you intend on the visualization.

1. From the context menu, select Add to from the menu.
2. Use the Arrow keys to select the location where you want to place the field. As you Arrow through the locations, an orange focus indicator appears on the target areas, such as on the Columns shelf or the Pages card.
3. Press the Spacebar to drop the item in the specified location. Tableau adds the field to the view and updates the visualization immediately.

When the field is dropped on the specified location, the focus returns to the Data pane.

If you'd like to cancel an action or close the context menu without making a selection, press Esc. This will return the focus to the field in the Data pane.

You can also build a visualization using your keyboard by interacting with the Show Me panel. To learn more about building a view with Show Me, see [Use Show Me to Start a View](https://help.tableau.com/current/pro/desktop/en-us/buildauto_showme.htm).

### Configure options for Filters and Marks cards

When you drop a field onto Filters or the Marks card, you need to complete a few more steps.

#### For Filters:

1. Drop the field onto the Filters card. The filter configuration dialog opens.
2. Use the Tab key to move between sections of the filter dialog (For example, General or Condition).
3. Press Enter to open a section or list of options.
4. Navigate through the available options using the Arrow keys.
5. Press Enter again to select the items you wish to filter.
6. After the filter is configured, press Tab until you reach the desired action button (For example, Reset, Apply, Cancel, or OK).
7. Press Enter to confirm your choice. The filter saves and the dialog closes automatically.

#### For the Marks card:

1. Drop the desired field on the Marks card.
2. Use the Arrow keys to select the specific visual property for encoding (For example, Color, Size, Label).
3. Press the Spacebar to place the field on that encoding box.

##### To configure settings for an existing field on the Marks card:

1. Make sure that the relevant card or field is in focus, then press Enter to open its context menu for more visualization options.
2. Use the Tab key to move through the various settings within the menu (For example, in the Color card, navigate through Edit Colors, Opacity, Border, and Halo).
3. With the setting in focus, adjust the value using the Arrow keys. For example, with Opacity in focus, use the Left or Down Arrow keys to decrease the opacity and the Right or Up Arrow keys to increase it.

### Interact with fields on the visualization with a keyboard

A field that has been placed on a visualization is often called a pill. You can move them to a different location, copy them to a different location, and remove them from the visualization, but the keyboard strokes are slightly different.

1. Use the Tab key to move through the worksheet until the pill you'd like to interact with is in focus.
2. Press Enter to open the pill's context menu.
3. Use the Arrow keys to navigate to your next action, such as Move to or Copy to, and press Enter again.
4. If you're moving or copying the pill, use the Arrow keys to select the location where you want to place the pill. As you Arrow through the locations, an orange focus indicator appears on the target areas.
5. Press the Spacebar to move or copy the item to the new location.
6. If you're removing a pill from the visualization, use the Arrow keys to navigate to Remove, and press Enter.

The focus remains in place. For example, if you've copied a pill to the Rows shelf, the focus remains on the Rows shelf.

## Keyboard controls for authoring

### Visualization authoring keystrokes

Use these keyboard controls to build visualizations without a mouse.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><thead>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Action</th>
                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Keystrokes</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Move the focus forward through the visualization elements</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Tab</span>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Move the focus backward through the visualization elements</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Shift + Tab</span>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p>Select and open a context menu</p>
                                <p>Expand or collapse a card</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Enter
</span>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Open context menu</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Enter </span>or <span class="uicontrol">Shift + F10</span></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Select or unselect an item in the schema</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Spacebar</span>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Move pill left</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl + Left Arrow</span>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Move pill right</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl + Right Arrow</span>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Cancel the action and return to the last location</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><span class="uicontrol">Esc</span>
                            </td>
                        </tr>
                    </tbody>
                </table>

### Drag-and-drop keystrokes

Use these keyboard controls to drag-and-drop items without a mouse.

 
| Action | Keystrokes |
| --- | --- |
| Enter drag-and-drop mode | Press Enter on a destination (for example, Columns) through the context menu |
| Move forward | Right or Down Arrow |
| Move backward | Left or Up Arrow |
| Drop item | Spacebar |
| Cancel | Esc |

### Walkthrough: Add a field to the worksheet using a keyboard in three steps

**Step one:** From the Data pane, use the Arrow keys to navigate to a field, and then press Enter to select it and open its context menu.  
![The Tableau Data pane with a dimension called Genre selected.](/tableau/current/en-us/online/en-us/Img/accessible_authoring_step1.png)  

**Step two:** Navigate the options using the Arrow keys, and then press Enter. For example, move the selection to Add to and press Enter.  
  
![The Tableau Data Pane with Genre selected. Genre's context menu is open and the focus is on "Sheet (Automatically)".](/tableau/current/en-us/online/en-us/Img/accessible_authoring_step2.png)

**Step three**: Use the Arrow keys to navigate to the desired location for the field, such as Sheet (Automatically), and then press Enter.  
  
![The Tableau workspace, where a table is now created after following the steps to create a viz.](/tableau/current/en-us/online/en-us/Img/accessible_authoring_step3.png)

Tableau automatically creates a viz with the field, dropping in the most logical location based on the data type and the current view.

## Build a Dashboard using your keyboard

You can add and remove worksheets from the dashboard, navigate through the dashboard, and access context menus on a dashboard. All using standard keyboard strokes.

### How keyboard focus works on the dashboard

Tab and Shift+Tab move between the main regions of the dashboard in reading order:

1. Toolbar
2. Left pane (Data pane, Analytics pane, or the Dashboard pane)
3. Dashboard canvas, or on a worksheet, the shelves and Marks card
4. Sheet tabs

Every main region functions as a single Tab stop. Once focused within a region, navigate through its options—like toolbar buttons—using the arrow keys. Pressing Enter or the Spacebar will activate or select the highlighted option, while pressing Esc lets you step back to the previous navigation level.

### Select and explore zones on a dashboard

Each item in a dashboard, such as a sheet, filter, legend, or container, is a zone. Zone controls appear only after you select the zone.

1. Press Tab to move focus to a zone. Zones are reached in layout order, with containers before the items inside them.
2. Press the Spacebar to select the zone. The zone menu button and drag handle appear.
3. Press Tab to move from the zone to its drag handle and then to its zone menu button. Use the arrow keys to move between the zone menu buttons.
4. Press Enter to move into the zone and work with its contents, such as a filter control. Use the arrow keys to move within it.
5. Press Esc to leave the zone content. Press Esc again to deselect the zone.
6. To open the zone's context menu from the zone, press Ctrl+Enter.

### Add a sheet or object to a dashboard

1. In the left pane, use the arrow keys to navigate to a sheet or dashboard object and press Enter to open its menu.
2. Use the Up and Down arrows to navigate to and then select Add to and press Enter.
3. Choose a destination:
    
    Dashboard (Automatically) places the item using Tableau's automatic placement.
    
    Dashboard Tiled Zones places the worksheet in a specific destination that you choose.
4. If you chose a specific destination, use the arrow keys to move between valid drop positions. Left or Up moves backward, and Right or Down moves forward. Movement does not loop around, and Tableau alerts you upon reaching the start or end position.
5. Press Spacebar or Enter to drop, or press Esc to cancel.

As you move, Tableau announces each position, for example: "B3 to C5. Inside Vertical Container. Left of Sales Chart. Above Profit Table." The position is a cell on a 26 × 26 grid over the dashboard. After a drop, Tableau announces any related legends or controls it added, such as "Ship Mode Filter Control added for Dual Axis."

Focus returns to the item you dragged from, or to the item you moved, after you drop or cancel.

### Dashboard authoring keystrokes

 
| Action | Keystrokes |
| --- | --- |
| Move between regions, zones, drag handle, and zone menu | Tab or Shift+Tab |
| Select or deselect a zone; activate the focused button | Spacebar |
| Move into zone content; activate the focused button | Enter |
| Leave zone content, then deselect the zone | Esc |
| Move within zone content or between zone menu buttons | Arrow keys |
| Open the zone context menu | Ctrl+Enter |

### Walkthrough: Add a worksheet to a dashboard using a keyboard in three steps

**Step one:** From the Data pane, use the arrow keys to navigate to a worksheet, and then press Enter to select it and open its context menu.  
  
![A dashboard interface displaying a sheet context menu.](/tableau/current/en-us/online/en-us/Img/dashboard_auth_step1_489x314.png)

**Step two**: Navigate to Add to using the arrow keys and press Enter.  
  
![A dashboard interface displaying expanded automatic and tiled zone placement options.](/tableau/current/en-us/online/en-us/Img/dashboard_auth_step2_489x288.png)

**Step three**: Select a target placement such as Dashboard (Automatically) with the arrow keys, then press Enter.  
  
![A dashboard with a worksheet now appearing on it.](/tableau/current/en-us/online/en-us/Img/dashboard_auth_step3_494x339.png)

Tableau automatically adds the worksheet to the dashboard, dropping it at the most logical location.