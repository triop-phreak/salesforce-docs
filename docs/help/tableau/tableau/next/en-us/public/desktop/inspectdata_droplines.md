---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 63f04788316bc568e968100f64790a07754f17315847f24f500ac63b73aa2239
title: Drop Lines
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/public/desktop/inspectdata_droplines.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/en-us/inspectdata_droplines.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b40a60d826fa8198ab8009f2e65afa45a4f6725acc42755bb2aa7da7b11214e
description: Use drop lines to distinguish marks and call out their position in a view.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Drop Lines

Use drop lines to distinguish marks and call out their position in the view. For example, in a view that is dense with scatter marks, you can turn on drop lines to show the position of a particular data point. When you add drop lines, a line is extended from the marks to one of the axes. You can show drop lines all the time or only when a mark is selected.

![A chart with drop lines shows the position of a data point. Lines connect the point to the Sales and Profit axes.](/tableau/next/en-us/public/desktop/en-us/Img/viewmarks_6.png)

**Note:** Drop lines do not display when you publish a view to Tableau Server or Tableau Cloud.

To add drop lines to the view, right-click (control-click on Mac) the pane and select Drop Lines > Show Drop Lines.

By default, drop lines are set to only show when the mark is selected. You can change this setting and specify other options in the Drop Lines dialog box.

Right-click (Control-click on Mac) the pane and select Drop Lines > Edit Drop Lines to open the Drop Lines dialog box.

In the Drop Lines dialog box select an axis to draw the line to, whether to always show the drop lines, and whether to show labels.

![The Drop Lines dialog box with options to configure drop lines.](/tableau/next/en-us/public/desktop/en-us/Img/viewmarks_7.png)