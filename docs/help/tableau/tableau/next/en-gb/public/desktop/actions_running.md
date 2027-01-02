---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20dcea271db60679e0f237ebe24691f0459f9a10d8cbbcc2edad26e602691d4e
title: Running Actions
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/public/desktop/actions_running.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/en-gb/actions_running.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49cebfb79694f728a033ff6a6a546015043e6be70a5b1a003c9ee3bb139d8f88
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

<table class="TableStyle-Basic-NoBorder" style="text-align: left;border-top: none;border-bottom: none;border-left: none;border-right: none;mc-table-style: url('Resources/TableStyles/Basic-NoBorder.css');" cellspacing="0"><colgroup><col title="1" style="width: 26;" class="Column-Column1"><col title="2" style="width: 26;" class="Column-Column1"><col title="3" style="width: 49;" class="Column-Column1"></colgroup><tbody style="vertical-align: top;"><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><span class="uicontrol">Hover</span></td><td class="BodyE-Column1-Body1"><span class="uicontrol">Select</span></td><td class="BodyD-Column1-Body1"><span class="uicontrol">Menu</span></td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><img src="https://help.tableau.com/v0.0/public/desktop/en-gb/Img/actions2.png" style="text-align: center;" alt="A scatter plot with two clusters of points."></td><td class="BodyB-Column1-Body1"><img src="https://help.tableau.com/v0.0/public/desktop/en-gb/Img/actions4.png" style="text-align: center;" alt="A scatter plot with two clusters of points and a cursor selecting one mark."></td><td class="BodyA-Column1-Body1"><img src="https://help.tableau.com/v0.0/public/desktop/en-gb/Img/actions1.png" style="text-align: center;" alt="Tooltip with product name, Ship Mode, Profit and Quality."></td></tr></tbody></table>

Links are not always visible for every worksheet and mark. Because links are mapped to specific fields in the data source, links will only be available for the worksheets that use the mapped fields. For example, if you add a hyperlink that uses both Latitude and Longitude as parameters in the link, the link will only be available to worksheets that use Latitude and Longitude in the view. Additionally, the link is only available on marks and headers that contain relevant values.