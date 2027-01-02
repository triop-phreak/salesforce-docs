---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 162103a695f77b0d32dad80c7411c78ba9e04a0aaa32216d1ddbf87a8d6d1139
title: Running Actions
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/actions_running.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/actions_running.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a7523c827cacadf95c7078cfd4355a7eb4b0a1fa42867da1d27b5c13b1b5726
description: Choose how users trigger actions in Tableau using Hover, Select, or Menu interaction methods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Running Actions

Depending on how the action is created, you can run an action using one of the following three methods:

- Hover - Rest the pointer over a mark in the view to run the action. This option works well for highlight and filter actions within a dashboard.
- Select - Click on a mark in the view to run the action. This option works well for all types of actions.
- Menu - On Tableau Desktop, right-click (control-click on Mac) a selected mark in the view and then select an option on the context menu. On Tableau Server or Tableau Cloud, left-click (click on Mac) on a selected mark in the view to see the context menu. This option works well for filter and URL actions.

<table class="TableStyle-Basic-NoBorder" style="text-align: left;border-top: none;border-bottom: none;border-left: none;border-right: none;mc-table-style: url('Resources/TableStyles/Basic-NoBorder.css');" cellspacing="0"><colgroup><col title="1" style="width: 26;" class="Column-Column1"><col title="2" style="width: 26;" class="Column-Column1"><col title="3" style="width: 49;" class="Column-Column1"></colgroup><tbody style="vertical-align: top;"><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><span class="uicontrol">Hover</span></td><td class="BodyE-Column1-Body1"><span class="uicontrol">Select</span></td><td class="BodyD-Column1-Body1"><span class="uicontrol">Menu</span></td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/en-gb/Img/actions2.png" style="text-align: center;" alt="A scatter plot with two clusters of points."></td><td class="BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/en-gb/Img/actions4.png" style="text-align: center;" alt="A scatter plot with two clusters of points and a cursor selecting one mark."></td><td class="BodyA-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/en-gb/Img/actions1.png" style="text-align: center;" alt="Tooltip with product name, Ship Mode, Profit and Quality."></td></tr></tbody></table>

Links are not always visible for every worksheet and mark. Because links are mapped to specific fields in the data source, links will only be available for the worksheets that use the mapped fields. For example, if you add a hyperlink that uses both Latitude and Longitude as parameters in the link, the link will only be available to worksheets that use Latitude and Longitude in the view. Additionally, the link is only available on marks and headers that contain relevant values.