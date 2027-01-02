---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85610f33e3d03ac8da3a0ef5812f27d879e7c3930cb1806a2e924cf24df2b8be
title: Drop Lines
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/pro/desktop/inspectdata_droplines.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-us/inspectdata_droplines.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d627a954457c5c2bbd733b27ba52f9d2550ece65dc0c8595b6ff709ca299229c
description: Use drop lines to distinguish marks and call out their position in a view.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Drop Lines

Use drop lines to distinguish marks and call out their position in the view. For example, in a view that is dense with scatter marks, you can turn on drop lines to show the position of a particular data point. When you add drop lines, a line is extended from the marks to one of the axes. You can show drop lines all the time or only when a mark is selected.

![A chart with drop lines shows the position of a data point. Lines connect the point to the Sales and Profit axes.](/tableau/next/en-us/pro/desktop/en-us/Img/viewmarks_6.png)

**Note:** Drop lines do not display when you publish a view to Tableau Server or Tableau Cloud.

To add drop lines to the view, right-click (control-click on Mac) the pane and select Drop Lines > Show Drop Lines.

By default, drop lines are set to only show when the mark is selected. You can change this setting and specify other options in the Drop Lines dialog box.

Right-click (Control-click on Mac) the pane and select Drop Lines > Edit Drop Lines to open the Drop Lines dialog box.

In the Drop Lines dialog box select an axis to draw the line to, whether to always show the drop lines, and whether to show labels.

![The Drop Lines dialog box with options to configure drop lines.](/tableau/next/en-us/pro/desktop/en-us/Img/viewmarks_7.png)