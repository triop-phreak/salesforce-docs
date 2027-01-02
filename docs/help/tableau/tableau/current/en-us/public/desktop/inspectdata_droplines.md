---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 73e66d562f9101fb05d339892fac8e5c83e45e3443f62f967b95c4f876bbfcf2
title: Drop Lines
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/inspectdata_droplines.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/inspectdata_droplines.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e74856693524dedad74d9b65da8df94452060065c7f079c5c15ef4d6d6efb046
description: Use drop lines to distinguish marks and call out their position in a view.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Drop Lines

Use drop lines to distinguish marks and call out their position in the view. For example, in a view that is dense with scatter marks, you can turn on drop lines to show the position of a particular data point. When you add drop lines, a line is extended from the marks to one of the axes. You can show drop lines all the time or only when a mark is selected.

![A chart with drop lines shows the position of a data point. Lines connect the point to the Sales and Profit axes.](/tableau/current/en-us/public/desktop/en-us/Img/viewmarks_6.png)

**Note:** Drop lines do not display when you publish a view to Tableau Server or Tableau Cloud.

To add drop lines to the view, right-click (control-click on Mac) the pane and select Drop Lines > Show Drop Lines.

By default, drop lines are set to only show when the mark is selected. You can change this setting and specify other options in the Drop Lines dialog box.

Right-click (Control-click on Mac) the pane and select Drop Lines > Edit Drop Lines to open the Drop Lines dialog box.

In the Drop Lines dialog box select an axis to draw the line to, whether to always show the drop lines, and whether to show labels.

![The Drop Lines dialog box with options to configure drop lines.](/tableau/current/en-us/public/desktop/en-us/Img/viewmarks_7.png)