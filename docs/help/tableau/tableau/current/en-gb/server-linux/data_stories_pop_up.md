---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee165009327072a88d522ad9710ded3238f8f8543894c609fd2c728e6e4db85c
title: Add a Pop-up Tableau Data Story to Your Dashboard
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/data_stories_pop_up.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/data_stories_pop_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b65c7af24b12b6fc216bc9e02326bc7bf6418311896307516436db0b41f1afa
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Add a Pop-up Tableau Data Story to Your Dashboard

**Important changes for Tableau Data Stories**

Tableau Data Stories were retired in Tableau Desktop, Tableau Cloud and Tableau Server in January of 2025 (2025.1). With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/en-gb/blog/tableau-pulse-and-tableau-ai).

You can place a Tableau Data Story in a pop-up window that allows your users to open a story, read it and then close it when they're done. This is a great way to save space being used by already-established dashboards or to reduce the amount of clutter and information on a dashboard.

1. [Add a Tableau Data Story to a Dashboard](https://help.tableau.com/current/server-linux/en-gb/data_stories_create.htm).
2. Set the container to Floating by clicking on the menu and selecting Floating.

> [!TIP]
> 
> Another way to set the container to Floating is by holding the shift key while dragging the container onto your dashboard.

1. Navigate to the Layout tab in the left-hand column and set the background colour to white.

![The Layout pane with the background set to 100% and white.](/tableau/current/en-gb/server-linux/en-gb/Img/data_stories_white_background.png)

1. Click on the menu that is associated with your floating container to show its settings, and select Add Show/Hide Button. This creates an "X" icon that allows you to show or hide your story.

![A Data Story with a large X icon that allows users to hide the story.](/tableau/current/en-gb/server-linux/en-gb/Img/data_stories_x.png)

**Note:** If your story is selected, your button is partially obscured by the sidebar options that are part of the Data Story object. Click anywhere outside of the story to reveal the button.

1. Hover over the "X" icon to show instructions for opening or closing the story. In this example, you're being prompted to press the Alt key at the same time as you click on the "X" icon.

![A Data Story object with a large X icon that allows users to hide the story and a tooltip that reads “Hide ‘Data Story’ (Alt+click to hide)](/tableau/current/en-gb/server-linux/en-gb/Img/data_stories_hide_story.png)

1. Collapse the story by clicking the "X" icon at the same time as pressing the key indicated in your prompt.

The story collapses, but the menu remains on the dashboard so that the user can expand the story when needed. You can move your collapsible, floating story around your dashboard as desired.