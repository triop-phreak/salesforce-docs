---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6da2bc7a141fb92f16ab7bbf9ea6168bf1cf11a1937904bc10f7bd10e695b5b
title: Drop Lines
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/inspectdata_droplines.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/inspectdata_droplines.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9bf7f62f15b94650fe5068fdfb7b038b51177a278a6f2e2b3dc934d3cd30f5b0
description: Use drop lines to distinguish marks and call out their position in a view.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Drop Lines

Use drop lines to distinguish marks and call out their position in the view. For example, in a view that is dense with scatter marks, you can turn on drop lines to show the position of a particular data point. When you add drop lines, a line is extended from the marks to one of the axes. You can show drop lines all the time or only when a mark is selected.

![A chart with drop lines shows the position of a data point. Lines connect the point to the Sales and Profit axes.](/tableau/current/en-gb/public/desktop/en-gb/Img/viewmarks_6.png)

**Note:** Drop lines do not display when you publish a view to Tableau Server or Tableau Cloud.

To add drop lines to the view, right-click (control-click on Mac) the pane and select Drop Lines > Show Drop Lines.

By default, drop lines are set to only show when the mark is selected. You can change this setting and specify other options in the Drop Lines dialog box.

Right-click (Control-click on Mac) the pane and select Drop Lines > Edit Drop Lines to open the Drop Lines dialog box.

In the Drop Lines dialog box select an axis to draw the line to, whether to always show the drop lines, and whether to show labels.

![The Drop Lines dialog box with options to configure drop lines.](/tableau/current/en-gb/public/desktop/en-gb/Img/viewmarks_7.png)