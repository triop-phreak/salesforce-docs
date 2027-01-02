---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e78e9846ef303c751187f4b6a5c0bf6fbf60f520e71fe9f5b6cef982647c2949
title: Keyboard Accessibility for Tableau on the Web
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/access_keyboard_navigation.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/access_keyboard_navigation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e5ed0ccaced7f74f96154a5eff1f6d2674f82baf36d00786e1650b855eaeff9
description: Reference of keyboard shortcuts and WAI-ARIA navigation patterns for interacting with web-rendered Tableau views.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Keyboard Accessibility for Tableau on the Web

## Author views and dashboards

Users can create and interact with visualizations and dashboards in Tableau Cloud or Tableau Server by using commonly supported WAI-ARIA standards for keyboard navigation.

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

### Dashboard authoring keystrokes

Use these keyboard controls to add and remove worksheets from the dashboard, navigate through the dashboard, and access context menus on a dashboard.

 
| Action | Keystrokes |
| --- | --- |
| Move between regions, zones, drag handle, and zone menu | Tab or Shift+Tab |
| Select or deselect a zone; activate the focused button | Spacebar |
| Move into zone content; activate the focused button | Enter |
| Leave zone content, then deselect the zone | Esc |
| Move within zone content or between zone menu buttons | Arrow keys |
| Open the zone context menu | Ctrl+Enter |

## Interact with views

Users sent a link to a WCAG-conformant viz in Tableau Cloud or Tableau Server can interact by using commonly supported WAI-ARIA standards for keyboard navigation. The following keyboard navigation also applies to embedded views.

### All components

 
| What to do | Keystrokes |
| --- | --- |
| Move focus to next navigation component | Tab |
| Move focus to previous navigation component | Shift+Tab |
| Button activation | Spacebar or Enter |

### Navigation panel and toolbar

To skip the navigation panel and toolbar, select Skip to Content.

 
| What to do | Keystrokes |
| --- | --- |
| Move focus to next component in navigation panel | Tab |
| Move focus to next item in toolbar | Right |
| Move focus to previous item in toolbar | Left |
| Activate the selected toolbar button | Enter |
| Escape toolbar button window | Esc |
| In a toolbar button window, move focus between components | Tab |
| In a toolbar button window, move focus for dropdown menus | Arrow keys |
| Select a new menu item from dropdown menus | Enter |
| Move focus between people or groups in a user selection box | Up/Down |
| Delete or remove additions in a selected toolbar window | Delete |

### Custom views toolbar window

 
| What to do | Keystrokes |
| --- | --- |
| Rename custom view | Ctrl+R |
| Set default custom view | Ctrl+D |
| Make visible to others toggle on/off | Ctrl+P |
| Delete selected custom view | Windows: Delete  
Mac OS: Fn+Delete |

### Comments pane

 
| What to do | Keystrokes |
| --- | --- |
| Apply comment snapshot to the view | Enter or Spacebar |
| Delete comment | Delete or Backspace |

### Sheet tabs

 
| What to do | Keystrokes |
| --- | --- |
| Move focus to previous | Left/Up |
| Move focus to next | Right/Down |
| Go to the focused tab | Enter |

### Legends

<table class="table--plain">
                    <colgroup><col>
                    <col>
                    </colgroup><thead>
                        <tr>
                            <th>What to do</th>
                            <th>Keystrokes</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Move focus to previous</td>
                            <td>Up</td>
                        </tr>
                        <tr>
                            <td>Move focus to next</td>
                            <td>Down</td>
                        </tr>
                        <tr>
                            <td>(Single column) move focus to previous, (Multi-column) move focus to left</td>
                            <td>Left</td>
                        </tr>
                        <tr>
                            <td>(Single column) move focus to next, (Multi-column) move focus to right</td>
                            <td>Right</td>
                        </tr>
                        <tr>
                            <td>Move focus to first item</td>
                            <td>Home</td>
                        </tr>
                        <tr>
                            <td>Move focus to last item</td>
                            <td>End</td>
                        </tr>
                        <tr>
                            <td>Toggle item selection</td>
                            <td>Spacebar</td>
                        </tr>
                        <tr>
                            <td>
                                <p>Toggle highlighting on and off</p>
                                <p class="note"><b>Note:</b> This is the keyboard equivalent of <span class="uicontrol">Highlight Selected Items</span>.</p>
                            </td>
                            <td>Enter</td>
                        </tr>
                        <tr>
                            <td>
                                <p>Clear all item selections</p>
                                <p class="note"><b>Note:</b> To view legend item text with more contrast, select individual legend items, and then switch highlighting on and off.</p>
                            </td>
                            <td>Esc</td>
                        </tr>
                    </tbody>
                </table>

### Filters

 
| What to do | Keystrokes |
| --- | --- |
| Move focus to previous item | Left/Up |
| Move focus to next item | Right/Down |
| Move focus to first item | Home |
| Move focus to last item | End |
| Toggle selection (check/clear checkboxes, select/clear radio buttons) | Spacebar |
| Apply changes, if Cancel or Apply buttons are available | Enter |
| Revert changes to default settings | Esc |

### Filter controls and search

 
| What to do | Keystrokes |
| --- | --- |
| Move focus from filter item to filter control buttons (search, Single Value (List)/Multiple Values (List), Single Value (Dropdown)/Multiple Values (Dropdown), Include/Exclude Values). Press Spacebar to select a button. | Shift+Tab |
| Move focus in the dropdown menu | Arrow keys |
| Choose a menu item | Enter |
| Press on search button and enter search term | Spacebar |
| Press to clear search input. Press Esc again to dismiss Search. | Esc |

### Parameter controls

#### Single value (list)

 
| What to do | Keystrokes |
| --- | --- |
| Move focus to previous item | Left/Up |
| Move focus to next item | Right/Down |
| Commit selection and update parameter value | Spacebar |

#### Single value (dropdown)

<table class="table--plain">
                    <colgroup><col>
                    <col>
                    </colgroup><thead>
                        <tr>
                            <th>What to do</th>
                            <th>Keystrokes</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>Dropdown list collapsed: Move focus to previous item and commit to value,</p>
                                <p>Dropdown list open: Move focus to previous item and commit to value; doesn't commit to value</p>
                            </td>
                            <td>Up</td>
                        </tr>
                        <tr>
                            <td>
                                <p>Dropdown list collapsed: Move focus to next item and commit to value,
</p>
                                <p>Dropdown list open: Move focus to next item and commit to value; doesn't commit to value</p>
                            </td>
                            <td>Down</td>
                        </tr>
                        <tr>
                            <td>
                                <p>Dropdown list collapsed: Open or close domain list,
</p>
                                <p>Dropdown list open: Commit selection of focused item</p>
                            </td>
                            <td>Spacebar</td>
                        </tr>
                        <tr>
                            <td>Dropdown list open: Collapse domain list without making a selection</td>
                            <td>Esc</td>
                        </tr>
                    </tbody>
                </table>

#### Slider

 
| What to do | Keystrokes |
| --- | --- |
| See previous item in domain and commit | Left/Up |
| See next item in domain and commit | Right/Down |

### View Data window

**Note:** The View Data keyboard shortcuts are available in Tableau Cloud, Tableau Server, and Tableau Desktop.

<table class="table--plain">
                    <colgroup><col>
                    <col>
                    </colgroup><thead>
                        <tr>
                            <th>What to do</th>
                            <th>Keystrokes</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Move focus to a visualization (viz)</td>
                            <td>Within a dashboard or workbook,  press Enter</td>
                        </tr>
                        <tr>
                            <td>
                                <p>With a viz in focus, open the <span class="uicontrol">View Data</span> window

</p>
                                <p class="note"><b>Note:</b>  The screen reader you're using might require some combination of modifier keys (Shift, Ctrl, Alt, Cmd) in conjunction with Enter. See the documentation for your screen reader.</p>
                            </td>
                            <td>Shift+Enter</td>
                        </tr>
                        <tr>
                            <td>Move focus to any cell within the data grid</td>
                            <td>Arrow keys</td>
                        </tr>
                        <tr>
                            <td>Interact with cells in a grid</td>
                            <td>Use the arrow keys to navigate to the cell. Press Enter to focus on an element within a cell. Then interact with the element using keyboard navigation, such as Enter or Space. To return to navigation mode, press Esc.</td>
                        </tr>
                        <tr>
                            <td>Move a column</td>
                            <td>Within the data grid, use the arrow keys to move focus to a cell in the desired column. Press Enter, use the down arrow key to select <span class="uicontrol">Move Left</span> or <span class="uicontrol">Move Right</span>, and then press Enter.</td>
                        </tr>
                        <tr>
                            <td>Sort by column</td>
                            <td>Within the data grid, use the arrow keys to move focus to a cell in the desired column. Press Enter, use the down arrow key to select <span class="uicontrol">Sort Ascending</span> or <span class="uicontrol">Sort Descending</span>, and then press Enter.</td>
                        </tr>
                        <tr>
                            <td>Remove a column</td>
                            <td>Within the data grid, use the arrow keys to move focus to a cell in the desired column. Press Enter, use the down arrow key to select <span class="uicontrol">Remove</span>, and then press Enter.</td>
                        </tr>
                        <tr>
                            <td>Move focus to another data table</td>
                            <td>Press Tab to move the focus to the <span class="uicontrol">Summary</span> tab. Use the down arrow key to move the focus to the desired data table within the <span class="uicontrol">Tabs</span> pane.</td>
                        </tr>
                        <tr>
                            <td>Edit number of rows</td>
                            <td>Press Tab to move the focus to the row count field. Type the desired row number, and then press Enter.</td>
                        </tr>
                        <tr>
                            <td>Show or hide aliases</td>
                            <td>Press Tab to move the focus to the <span class="uicontrol">Settings</span> button. Press Enter to show aliases, and press Enter again to hide aliases.</td>
                        </tr>
                        <tr>
                            <td>Add or remove fields</td>
                            <td>Press Tab to move the focus to the <span class="uicontrol">Show Fields</span> button. Press Enter to display a list of fields in the data source. Use the arrow keys to move the focus to each field name. Press Enter to remove any undesired fields from the data grid. To add fields back to the data grid, press Enter on the desired field to reselect it.</td>
                        </tr>
                        <tr>
                            <td>Download the data as it displays in the <span class="uicontrol">View Data</span> window</td>
                            <td>Press Tab to move the focus to the <span class="uicontrol">Download</span> button, and then press Enter.
                       A CSV file containing your customized view of the data downloads in your browser.</td>
                        </tr>
                        <tr>
                            <td>Close the <span class="uicontrol">View Data</span> window</td>
                            <td>Windows: ALT+F4<br>Mac OS: Cmd+W</td>
                        </tr>
                    </tbody>
                </table>

In the View Data window, there are several tab stops that enable you to customize the data that displays.

![Example table shown in the View Data window with callouts showing the sequence of tab stops](/tableau/current/en-us/pro/desktop/en-us/Img/access_viewdata_tabstops.png)

- **A** - Selected cell within the data grid
- **B** - Tabs pane, expand/collapse
- **C** - Tabs pane, current selection
- **D** - Row count field
- **E** - Settings button
- **F** - Show Fields button
- **G** - Download button

### Visualization headers

<table class="table--plain">
                    <colgroup><col>
                    <col>
                    </colgroup><thead>
                        <tr>
                            <th>What to do</th>
                            <th>Keystrokes</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Move focus to a visualization (viz)</td>
                            <td>Within a dashboard or workbook,  press Enter</td>
                        </tr>
                        <tr>
                            <td>With a viz in focus, move to the left, top, right, or bottom headers</td>
                            <td>Arrow keys</td>
                        </tr>
                        <tr>
                            <td>Navigate into a header</td>
                            <td>Enter</td>
                        </tr>
                        <tr>
                            <td>
                                <p>Navigate within a header or nested header</p>
                            </td>
                            <td>Arrow keys</td>
                        </tr>
                        <tr>
                            <td>Toggle header highlighting on/off</td>
                            <td>Spacebar</td>
                        </tr>
                        <tr>
                            <td>Back out of a header</td>
                            <td>Esc</td>
                        </tr>
                    </tbody>
                </table>

### Example: Navigate a View in Tableau Cloud or Tableau Server

This example shows how you can navigate and interact with a view using keyboard navigation.

1. Press Tab to move the focus to the visualization.
    
    **Note:** The Skip to Content button lets you skip over the navigation panel and toolbar. To go directly to the view page, press Enter to select Skip to Content.
    
    ![Skip to content button](/tableau/current/en-us/pro/desktop/en-us/Img/Skip_to_content.png)
    
    **Note:** In a workbook that has multiple sheet tabs, press Tab to move the focus to the Tabs pane, and use the arrow keys to move focus between tabs. Then press Enter or Spacebar to open a specific sheet.
    
    ![Blue border around a viz indicating the focus is on the viz](/tableau/current/en-us/pro/desktop/en-us/Img/access_vizfocus.png)
    
    This image shows the visualization area in a sheet. A blue border indicates the focus.
2. Navigate to filters and legends in the view by pressing Tab.
    
    To change a filter setting, press Tab to move focus to the filter, and then press the arrow keys to move between items.
    
    - Press Spacebar to switch item selections.
    - For dropdown filters - Press Enter to apply filter changes. Press Esc to revert changes to the default settings.
    
    To highlight legend items, press Tab to move focus to the legend, and then press the arrow keys to move between items.
    
    - Press Spacebar to switch item selections.
        
        **Note**: To view legend item text with more contrast, select individual legend items, and then switch highlighting on and off.
    - Press Enter to highlight the selected legend items in the view. Press Enter again to turn off highlighting.
    - Press Esc to clear all item selections.
    
    See the table of keystrokes at the beginning of this article for the list of keystroke options for legends and filters.
3. To access underlying data that can be read by your screen reader, tab the focus to the visualization area and then press Enter.
    
    **Note**: Your screen reader may require some combination of modifier keys (Shift, Ctrl, Alt, Cmd) in conjunction with Enter. See the documentation for your screen reader for details.
    
    ![Blue border around a viz indicating the focus is on the viz](/tableau/current/en-us/pro/desktop/en-us/Img/access_viewfocus.png)
    
    The **View Data** window opens in a new browser window.
    
    ![Example table shown in the Summary tab of the View Data window](/tableau/current/en-us/pro/desktop/en-us/Img/access_viewdata_summary.png)
    
    In the View Data window, the first cell of the data grid is in focus. Use the arrow keys to move the focus to any cell within the data grid.
    
    With a cell in focus, press Enter to open the context menu to move, sort, or remove a column.
    
    ![Example table shown in the Summary tab of the View Data window with the context menu displayed](/tableau/current/en-us/pro/desktop/en-us/Img/access_viewdata_columncontext.png)
    
    To move the focus to the Tabs pane, press Tab. Press Enter to expand or collapse the pane.
    
    To change the data shown within the table, press Tab to move the focus within the Tabs pane. Use the arrow keys to move the focus to a specific data table, and press Enter.
    
    Press Tab to move the focus to the row count field. To edit the row count, type the desired row number and press Enter.
    
    Press Tab to move the focus to the Settings button. Press Enter to Show Aliases, and press Enter again to hide aliases.
    
    Press Tab to move the focus to the Show Fields button. Press Enter to display a list of fields in the data source. Use the arrow keys to move the focus to each field name. Press Enter to switch the selection of fields in the data grid.
    
    ![Example table shown in the Summary tab of the View Data window with the Show Fields menu displayed](/tableau/current/en-us/pro/desktop/en-us/Img/access_viewdata_showfields.png)
    
    Press Tab to move the focus to the Download button. Press Enter. A CSV file containing your customized data is downloaded in your browser.
    
    **Note:** The web browser you're using might require a different key combination to open downloaded files. See the documentation for your web browser.
    
    Press ALT+F4 (Windows) or Cmd+W (Mac OS) to close the View Data window.
4. To access buttons in the toolbar, tab the focus to the toolbar area and then use the right arrow to move to the next toolbar button.
    
    Press Enter to activate the Comments button on the toolbar.
    
    Type your comment in the Add a comment field. To add a snapshot to your comment, press Tab to move the focus to the snapshot button. Press Enter to add a snapshot. Press Tab to move the focus to the Post button. Press Enter to add the comment.
    
    Press Tab to move through options in the button's window, including exiting the window.

## Manage Content

Use the following keyboard interactions to manage content on Tableau Server or Tableau Cloud.

### Organize Your Favorites or Collections

On your Favorites page or collections that you own, you can move items when content is displayed in grid view. The order you arrange items in appears as the custom order under the Sort By menu. For more information, see [Mark Favorites](https://help.tableau.com/current/pro/desktop/en-us/favorites.htm).

 
| What to do | Keystrokes |
| --- | --- |
| Pick up item | Windows: Alt+Up Mac OS: Option+UP |
| Move item left | Left |
| Move item right | Right |
| Undo move | Esc or Tab |
| Drop item | Windows: Alt+Down Mac OS: Option+Down |

## Interact with Tableau Pulse

### Edit Tableau Pulse definitions

When you create or edit a metric definition in Tableau Pulse, you can use the keyboard to navigate within steps and to skip steps.

![Tableau Pulse definition steps](/tableau/current/en-us/pro/desktop/en-us/Img/pulse_edit_definition_stepper.png)

| What to do | Keystrokes |
| --- | --- |
| Move to next step in list of steps | Right/Down |
| Move to previous step in list of steps | Left/Up |
| Open selected step | Enter |
| Back to list of steps | Esc |
| Skip to save or next button | Windows: Ctrl+Shift+Enter  
Mac OS: Cmd+Shift+Enter |
| Skip to cancel button | Windows: Ctrl+Shift+Backspace  
Mac OS: Cmd+Shift+Delete |