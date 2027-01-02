---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b576660cfb3485af19c1f323040f4c5b7ded424b3d926d642a9859acf4e982c
title: Refresh Parameters in a Tableau Data Story
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/public/desktop/data_stories_parameter_refresh.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/en-us/data_stories_parameter_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ead291016c202e0bdd66afbb132b306238552ada298a6673b087f8743e8f2aa7
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Refresh Parameters in a Tableau Data Story

**Important changes for Tableau Data Stories**

Tableau Data Stories were retired in Tableau Desktop, Tableau Cloud, and Tableau Server in January of 2025 (2025.1). With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/blog/tableau-pulse-and-tableau-ai).

If you’ve added a parameter to your dashboard and are using Data Stories, you’ll notice that clicking the parameter refreshes your visualization, but not the story. This happens because the parameter doesn’t refresh the underlying data like a filter does.

To refresh your Tableau Data Story with the parameter data, add a "refresh" button to your dashboard that updates your story to align with your parameter.

1. Create a new sheet in your workbook.
2. Create a Calculated Field in the new sheet with the following info:

> > Name: Refresh
> > 
> > Contents: "refresh"

![A calculated field that is named "Refresh" and contains the word “refresh”](/tableau/next/en-us/public/desktop/en-us/Img/data_stories_parameter_calcfield.png)

1. Click OK, and then drag the new calculated field (Refresh) onto your new sheet.
2. Right-click the field and click Show Header to hide the header.

![The open menu for Refresh with “Show Header” selected.](/tableau/next/en-us/public/desktop/en-us/Img/data_stories_parameter_showheader.png)

1. Choose a shape for your button.

![The open menu for the Mark with Square selected.](/tableau/next/en-us/public/desktop/en-us/Img/data_stories_parameter_shape.png)

1. Return to your dashboard and drag the sheet containing the refresh button onto your dashboard next to the parameter.
2. Hover over the button, select More Options, and click Title to hide the title.
3. Hover over the button and click Use as Filter.

![The object is selected, the filter icon is clicked, and “Use as Filter” is selected.](/tableau/next/en-us/public/desktop/en-us/Img/data_stories_parameter_refreshfilter.png)

1. Adjust your parameter and then click on the new refresh button. The button updates your story to align with the parameter.