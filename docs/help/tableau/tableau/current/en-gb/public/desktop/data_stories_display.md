---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 577fed4263693de8885b4e55a9262600bcd2134501e57814edfeb78e8779e6b4
title: "Configure Tableau Data Story Settings: Display"
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/data_stories_display.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/data_stories_display.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 068391fb96ad0960d438ef06cbdef944e1fc7fffc3136486c46793b1730097ad
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Configure Tableau Data Story Settings: Display

**Important changes for Tableau Data Stories**

Tableau Data Stories were retired in Tableau Desktop, Tableau Cloud and Tableau Server in January of 2025 (2025.1). With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/en-gb/blog/tableau-pulse-and-tableau-ai).

You can configure how the text in your Tableau Data Story is displayed, such as font colour and size. You can also choose whether your story uses bulleted lists or paragraphs.

## Configure the display for your story

1. [Add a Tableau Data Story to a Dashboard](https://help.tableau.com/current/public/desktop/en-gb/data_stories_create.htm).
2. From your dashboard, click on the Settings icon in the top-left corner of your Data Story object.
3. In the Data Story dialog box, click on the Display tab.
4. Choose whether you want your story structure to be Bullets or Paragraphs.
5. Choose your Font Size.
6. Pick colours to represent good and bad changes (available for continuous stories).
7. Choose whether to use Dynamic Ordering.
8. Choose whether to use a Condensed View.
9. Click Save.

## Understand when to use story display settings

To use colour, your story must be continuous. When using colour, you can choose colours from the palette to represent good changes and bad changes. For your story to know whether a change is good or bad, you must assign meaning to larger values in the Characteristics tab. For more information, see [Configure Tableau Data Story Settings: Characteristics](https://help.tableau.com/current/public/desktop/en-gb/data_stories_characteristics.htm). After you configure your display, the styles and colours are applied in your story based on thresholds for trend line or segment analytics.

If you turn on Dynamic Ordering, the insights for measures in a story are dynamically ordered from the best to the worst average value. If you already have an order you want to maintain, turn off Dynamic Ordering.

If you turn on Condensed View, additional space is removed from your story. This is helpful if you don’t have much extra space in your dashboard or when you have multiple Data Story objects in a dashboard.