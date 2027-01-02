---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba96b0b94c6f016ca19c653d9d0e194f66fc2a4c241fd1d599e590bf754d35cc
title: Add a Pop-Up Tableau Data Story to Your Dashboard
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/data_stories_pop_up.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/data_stories_pop_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5161e233eb61c6925e9f66cd7f783fb8bc99066617601ea7f4a6f0092a2eed24
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Add a Pop-Up Tableau Data Story to Your Dashboard

**Important changes for Tableau Data Stories**

Tableau Data Stories were retired in Tableau Desktop, Tableau Cloud, and Tableau Server in January of 2025 (2025.1). With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/blog/tableau-pulse-and-tableau-ai).

You can place a Tableau Data Story in a pop-up window that allows your users to open a story, read it, and then close it when they're done. This is a great way to save space being used by already-established dashboards or to reduce the amount of clutter and information on a dashboard.

1. [Add a Tableau Data Story to a Dashboard](https://help.tableau.com/current/public/desktop/en-us/data_stories_create.htm).
2. Set the container to Floating by clicking the menu and selecting Floating.

> [!TIP]
> 
> Another way to set the container to Floating is by holding the shift key while dragging the container onto your dashboard.

1. Navigate to the Layout tab in the left-hand column and set the background color to white.

![The Layout pane with the background set to 100% and white.](/tableau/current/en-us/public/desktop/en-us/Img/data_stories_white_background.png)

1. Click the menu that is associated with your floating container to show its settings, and select Add Show/Hide Button. This creates an "X" icon that allows you to show or hide your story.

![A Data Story with a large X icon that allows users to hide the story.](/tableau/current/en-us/public/desktop/en-us/Img/data_stories_x.png)

**Note:** If your story is selected, then your button is partially obscured by the sidebar options that are part of the Data Story object. Click anywhere outside of the story to reveal the button.

1. Hover over the "X" icon to show instructions for opening or closing the story. In this example, you're being prompted to press the Alt key at the same time you click the "X" icon.

![A Data Story object with a large X icon that allows users to hide the story and a tooltip that reads “Hide ‘Data Story’ (Alt+click to hide)](/tableau/current/en-us/public/desktop/en-us/Img/data_stories_hide_story.png)

1. Collapse the story by clicking the "X" icon at the same time as pressing the key indicated in your prompt.

The story collapses, but the menu remains on the dashboard so that the user can expand the story when needed. You can move your collapsible, floating story around your dashboard as desired.