---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d01f014e7541d5c7586a969c4a853d31e297962cea420f4645043280f8bbe566
title: Manage Sheets in Dashboards and Stories
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/environ_workbooksandsheets_sheets_hideshow.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/environ_workbooksandsheets_sheets_hideshow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: afca1dcbc428f759ee15e89176b4f26a1e09e1322566885e6c2b87ab4f31509d
description: Hide, show, and navigate sheets to manage workbooks and design dashboards.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Manage Sheets in Dashboards and Stories

Hiding, showing, and navigating to sheets helps you more easily manage workbooks and design dashboards.

## Hide and show sheets

To streamline the editing process for large workbooks, hide and show sheets as you work.

For Viz in Tooltip, see [Hide or show a Viz in Tooltip worksheet](https://help.tableau.com/current/pro/desktop/en-us/viz_in_tooltip.htm#Hide).

### What sheets can I hide?

While editing a workbook, you can hide any sheet contained in a dashboard or story. (That includes dashboard sheets in stories.)

Sheets that aren't in a dashboard or story are always visible while editing workbooks. However, you can hide any sheet in workbooks you publish to Tableau Cloud or Tableau Desktop. See [Comprehensive Steps to Publish a Workbook](https://help.tableau.com/current/pro/desktop/en-us/publish_workbooks_howto.htm).

### Hide or unhide all sheets

To hide all of a dashboard or story's sheets, right-click (Windows) or Control-click (macOS) the dashboard's tab at the bottom of the screen, and select Hide All Sheets. You can later select Unhide All Sheets if needed.

![A menu with Hide All Sheets highlighted.](/tableau/current/en-us/pro/desktop/en-us/Img/understanding4_web.png)

### Hide an individual sheet

1. Look for the sheet in the tabs at the bottom of the screen. Or, if you're viewing a dashboard or story, look in the Sheets list at left:
    
    ![List of worksheets available to use on a dashboard.](/tableau/current/en-us/pro/desktop/en-us/Img/sheet_viewer.png)
2. Right-click (Windows) or Control-click (macOS) the sheet name, and select Hide Sheet.
    
    ![Option to hide a sheet onto a dashboard.](/tableau/current/en-us/pro/desktop/en-us/Img/sheet_viewer_show.png)
    
    **Note:** From the sheets list to the left of a dashboard or story, you can hide only sheets used in that particular dashboard or story. You can identify these sheets by the blue checkmark on the sheet icon.

### Unhide an individual sheet

1. At the bottom of the screen, click the tab for the dashboard or story that contains the sheet. You can identify dashboards and stories by grid and book icons, respectively.
    
    ![Dashboard story icons.](/tableau/current/en-us/pro/desktop/en-us/Img/tabs_dashboard_story.png)
    
    **Note:** If a story has a hidden dashboard that in turn has a hidden sheet, first go to the hidden dashboard from the story, and then to the hidden sheet from the dashboard.
2. In the list at left, right-click (Windows) or Control-click (macOS) the sheet, and clear the Hide Sheet checkbox.
    
    ![Option to hide a sheet onto a dashboard.](/tableau/current/en-us/pro/desktop/en-us/Img/sheet_viewer_hide.png)

## Navigate between sheets, dashboards, and stories

Tableau lets you quickly navigate back and forth between sheets and related dashboards and stories, helping you better optimize the design of each.

### Go from a dashboard or story to a sheet it contains

**Tip:** If a sheet is hidden, this technique temporarily shows it so you can get a closer look at it. The sheet is hidden again when you switch to another sheet.

Do either of the following:

- On the dashboard itself, select the item that references the hidden sheet. Then click the drop-down arrow in the top left or right corner, and select Go to Sheet.
    
    ![A dashboard showing an option to Go to Sheet.](/tableau/current/en-us/pro/desktop/en-us/Img/sheet_goto.png)
- In the Sheets list to the left of the dashboard, click the icon to the right of the sheet name.
    
    ![A dashboard showing an option to Go to Sheet.](/tableau/current/en-us/pro/desktop/en-us/Img/sheet_goto_list.png)

### Go from a sheet to related dashboards and stories

To quickly go to dashboards and stories a sheet appears in, right-click the sheet tab and open the Used in menu.

![A menu that shows formatting options with Used In selected.](/tableau/current/en-us/pro/desktop/en-us/Img/used_in.png)