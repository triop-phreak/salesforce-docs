---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8601f3c9b8b1f7f436e80371c945f067a562973648ea6ff4a0093f79c1d1af7
title: Highlight Toolbar Button
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/actions_highlight_toolbar.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/actions_highlight_toolbar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 375033218e6c3d74f1dd887edf61e0f1fc826813478cd6c06ec3aba8f3cc86b2
description: Use the toolbar highlight button to emphasize related marks across a view by selected fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Highlight Toolbar Button

Another way to add a highlight action is to use the highlight button in the toolbar. Similar to legend highlighting, the toolbar button lets you highlight a collection of related marks in the view and functions the same way that two-way highlighting does. To turn on highlighting, select the fields you want to use for highlighting on the toolbar menu. The drop-down list shows the active fields in the view. Then select a mark in the view to see the related data.

![Highlight menu accessed from the toolbar.](/tableau/current/en-us/public/desktop/en-us/Img/highlightaction10.png)

For example, the view below shows Sales vs. Profit by Region. If you turn on highlighting for Ship Mode, when a mark is selected, all other marks that were shipped via that mark's ship mode are highlighted. In this example you can quickly see all products from across the United States that were shipped via Second Class.

![Hightlighter used to see all products on a viz shipped via second class.](/tableau/current/en-us/public/desktop/en-us/Img/highlightaction11.png)

The toolbar menu also lets you highlight on All Fields or Dates and Times. All Fields considers all fields in the view when identifying matching records; Dates and Times considers all date and time fields in the view.

When you use the Highlight toolbar button in Tableau Desktop, an action is created in the Actions dialog box. You can modify the action to create more advanced highlighting behavior. For more information about editing actions, see [Create Advanced Highlight Actions](https://help.tableau.com/current/public/desktop/en-us/actions_highlight_advanced.htm).

Finally, you can use the toolbar button to disable highlighting across the entire workbook or for just the active sheet. These options disable highlighting for legends only. They do not turn off the ability to manually highlight marks or use the Highlighter control.

When you turn off highlighting from the toolbar button, the highlight icon is hidden on the legend, and the Highlight Selected items menu option is grayed out on the context menu for the legend.

![Option to disable highlighting from the toolbar.](/tableau/current/en-us/public/desktop/en-us/Img/highlightaction12.png)