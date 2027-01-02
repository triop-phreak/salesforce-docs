---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 44302647b737409ffae23eb9b4af8b0a28fbcf13a03c02461a4f572cac475de0
title: Reorganizing the Workspace
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/environ_workspace_reorganize.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/environ_workspace_reorganize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2160bc8dd31910f8f72c4dea98f0760e53ff273d01d51a3850e53117b3c4509a
description: Reorganize the Tableau workspace by rearranging cards and using Presentation Mode and Canvas Mode.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Reorganizing the Workspace

Every worksheet contains a variety of cards, shelves, legends, and so on. You can reorganize the workspace by rearranging cards, hiding and showing specific parts of the workspace, and hiding everything but the view using Presentation Mode, or expanding the view while keeping core authoring controls using Canvas Mode.

## Rearranging Cards

A worksheet contains several cards that contain shelves, legends, and other controls. Each card can be rearranged to create a custom workspace. To move a card, point the cursor at the title area of the card you want to move. When the cursor becomes the move symbol ![Move cursor icon.](/tableau/current/en-us/public/desktop/en-us/Img/move_cursor.png), click and drag the card to a new position. As you drag the card around the worksheet, the possible positions for it are highlighted with a black bar.

![A stacked bar chart with color applied to segment.](/tableau/current/en-us/public/desktop/en-us/Img/rearrange3.png)

You can restore the worksheet windows to their default state by selecting Reset Cards on the Show/Hide Cards toolbar control.

## Showing and Hiding Parts of the Workspace

Just about everything in the workspace can be turned on and off so you can avoid cluttering the worksheet with unnecessary cards, shelves, etc.

- To show and hide the toolbar or status bar, select Window and then select what you want to hide.
- To show and hide the window on the left side, which is either the Data pane (for worksheets), the Dashboard pane (for dashboards), or the Dashboards and Sheets pane (for stories); click the Minimize button ![Minimize button](/tableau/current/en-us/public/desktop/en-us/Img/environ_workspace_reorganize_dwminimize.png) in the upper right corner of the pane. The pane is minimized to the bottom left corner of the workbook. Click the same button again to restore the pane.
- To show or hide a card click Show/Hide Cards ![The Show/Hide Cards icon.](/tableau/current/en-us/public/desktop/en-us/Img/worksheet_windows.png) on the toolbar and then select the card you want to show or hide.

You can restore the worksheet windows to their default state by selecting Reset Cards on the Show/Hide Cards toolbar control.

## Presentation Mode

Sometimes you may want to use Tableau to present your findings. Rather than hiding each card or shelf one at a time, you can switch to presentation mode. Presentation mode hides everything on the sheet except for the view and its associated legends, filter cards, parameter controls, and worksheet tabs.

- To switch in and out of presentation mode, click the Presentation Mode ![Display presentation icon.](/tableau/current/en-us/public/desktop/en-us/Img/pres_mode.png) button on the toolbar or select Window \> Presentation Mode.

Use the presentation mode controls in the bottom right corner to move between sheets and more. Each presentation mode control is described below.

<table>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/filmstripicon_reader.png" alt="Filmstrip icon.">
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Show Filmstrip - shows the sheets as thumbnails at the bottom of the workspace.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/sheettab_reader.png" alt="Show tabs icon.">
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Show Tabs - shows the sheet tabs at the bottom of the workspace.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/presentation_mode2.png" alt="Left and right arrow triangles. ">
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Previous/Next Sheet - advances forward or backward through the sheets in a workbook.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/presentation_mode3.png" alt="Capture icon.">
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Enter/Exit Full Screen - switches between expanding the workbook to fill the entire screen and showing it in a window.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/pres_mode.png" alt="Display presentation icon.">
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Exit Presentation&nbsp;Mode - returns the workbook to showing the entire workspace including the menus, toolbar, and the Data pane.</td>
                        </tr>
                    </tbody>
                </table>

## Canvas Mode

Starting in Tableau Desktop version 2026.3.1, Canvas Mode expands your visual workspace while keeping core authoring controls available. In Canvas Mode, the main toolbar (including Undo, Redo, Presentation Mode, Focus, Show Me, and Tableau Agent), the Data Source tab, and the status bar stay visible. The Data pane, Rows and Columns shelves, and Marks, Filters, and Pages cards are hidden.

To switch in and out of Canvas Mode, click the Canvas Mode icon ![](/tableau/current/en-us/public/desktop/en-us/Img/canvas_mode_icon_24x24.png)on the toolbar or go to Window and select Canvas Mode.

How Canvas Mode differs from Presentation Mode

  
|   | Canvas Mode | Presentation Mode |
| --- | --- | --- |
| Saved state | Not saved. Resets when you reopen the workbook | Saved in the .twb file and restored when you reopen the workbook |
| Main toolbar | Stays visible | Hidden |
| Data Source tab and status bar | Stay accessible | Hidden |