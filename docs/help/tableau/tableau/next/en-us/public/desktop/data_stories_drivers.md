---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8018b8d0c8f8bbc814c7787885e303f59e4e440e7d4cb5030b866fa80c0d8ad3
title: "Configure Tableau Data Story Settings: Drivers"
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/public/desktop/data_stories_drivers.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/en-us/data_stories_drivers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87b70c085a456310e7115e8dd383c98a29b7224140c560f735b9b5927f0b2de0
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Configure Tableau Data Story Settings: Drivers

**Important changes for Tableau Data Stories**

Tableau Data Stories were retired in Tableau Desktop, Tableau Cloud, and Tableau Server in January of 2025 (2025.1). With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/blog/tableau-pulse-and-tableau-ai).

Hypothetically, let's say your month-over-month sales increased significantly. What drove that increase in sales? And what might have detracted from (offset) those increased sales? Setting up drivers in your Data Story can answer those questions.

In Data Stories, drivers contribute toward a total value. Offseters detract from a total value. You'll find insights about drivers and offsetters in discrete and continuous stories. And these insights make it easy to understand exactly what's going on in the data and why.

## Set dimension drivers

1. [Add a Tableau Data Story to a Dashboard](https://help.tableau.com/v0.0/public/desktop/en-us/data_stories_create.htm).
2. From your dashboard, click the Settings icon at the top-left corner of your Data Story object.
3. In the Data Story dialog box, click the Drivers tab.
4. From the Dimension Drivers section, select the type of driver that has the greatest impact on your analysis:  
    For Count, set the maximum number of contributors and offsetters.  
    For Individual %, set thresholds for writing about individual contributors and offsetters.  
    For Cumulative %, set thresholds for writing about contributors and offsetters based on their collective value.
5. Click Save.

## Understand dimension driver types

- Count specifies the number of entities (contributors and offsetters) called out in your story. For example, use Count to see the top three contributors and offsetters in your data.
- Individual % sets a threshold, and values higher than that threshold are included in your story. For example, use Individual % to specify that you want to write about only entities that represent more than 5% of the total value.
- Cumulative % sets a percentage threshold of the total value that included entities collectively account for. For example, use Cumulative % to specify that you want to write about the entities that contributed to at least 90% of that total value. In this example, entities are written about in order of magnitude until the cumulative value of those entities account for 90% of the total value.

## Use secondary contributors

To use secondary contributors, you must have a second dimension that isn't time. When you use secondary contributors, each driver that is written about also has details about and drivers for its secondary contributor. For example, if you are analyzing store sales, a secondary contributor would be a class within a department. Secondary contributors allow for deeper analysis. But secondary contributors can also contain a lot of information to fit into a single sentence in your story.

## Set metric drivers

For measures that are composed of other subcategory measures, driver analysis can explain the impact that each measure had on the top-level value. For example, material costs and operating costs contribute to total cost.

To use metric drivers, you must have multiple measures for metric analysis. Then, you can specify the relationships between each measure.

1. [Add a Tableau Data Story to a Dashboard](https://help.tableau.com/v0.0/public/desktop/en-us/data_stories_create.htm).
2. From your dashboard, click the Settings icon at the top-left corner of your Data Story object.
3. In the Data Story dialog box, click the Drivers tab.
4. From the Metric Drivers section, first choose the measure that is a subcategory of another measure.
5. Then, choose the measure that is the primary category.
6. Click Save.

> [!TIP]
> 
> The verbosity setting also applies to drivers. By changing your story's verbosity setting, you can adjust the way insights are written. If you use high verbosity, then you'll see more information in parentheses. If you use low verbosity, then you'll get a more concisely written insight about your drivers. For more information, see [Configure Tableau Data Story Settings: Narrative](https://help.tableau.com/v0.0/public/desktop/en-us/data_stories_narrative.htm).

![Animation of clicking the Settings icon in a Data Story Object, setting dimension drivers, setting metric drivers, and saving.](/tableau/next/en-us/public/desktop/en-us/Img/data_stories_drivers.gif)