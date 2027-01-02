---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2b3c62bec4ffcb6d90c7029e07eec8b918b3f75fdccd8e903eaec83673eafc6
title: "Configure Tableau Data Story Settings: Drivers"
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/data_stories_drivers.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/data_stories_drivers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7593d58faaf26ab1d6a98e5569ef7bc3bc531ce53960504c7bf559da473abd5b
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Configure Tableau Data Story Settings: Drivers

**Important changes for Tableau Data Stories**

Tableau Data Stories were retired in Tableau Desktop, Tableau Cloud and Tableau Server in January of 2025 (2025.1). With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/en-gb/blog/tableau-pulse-and-tableau-ai).

Hypothetically, let’s say your month-over-month sales increased significantly. What drove that increase in sales? And what might have detracted from (offset) those increased sales? Setting up drivers in your Data Story can answer those questions.

In Data Stories, drivers contribute towards a total value. Offsetters detract from a total value. You’ll find insights about drivers and offsetters in discrete and continuous stories. And these insights make it easy to understand exactly what's going on in the data and why.

## Set dimension drivers

1. [Add a Tableau Data Story to a Dashboard](https://help.tableau.com/current/public/desktop/en-gb/data_stories_create.htm).
2. From your dashboard, click on the Settings icon in the top-left corner of your Data Story object.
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

To use secondary contributors, you must have a second dimension that isn’t time. When you use secondary contributors, each driver that is written about also has details about and drivers for its secondary contributor. For example, if you are analysing store sales, a secondary contributor would be a class within a department. Secondary contributors allow for deeper analysis. But secondary contributors can also contain a lot of information to fit into a single sentence in your story.

## Set metric drivers

For measures that are composed of other subcategory measures, driver analysis can explain the impact that each measure had on the top-level value. For example, material costs and operating costs contribute to total cost.

To use metric drivers, you must have multiple measures for metric analysis. Then, you can specify the relationships between each measure.

1. [Add a Tableau Data Story to a Dashboard](https://help.tableau.com/current/public/desktop/en-gb/data_stories_create.htm).
2. From your dashboard, click on the Settings icon in the top-left corner of your Data Story object.
3. In the Data Story dialog box, click the Drivers tab.
4. From the Metric Drivers section, first choose the measure that is a subcategory of another measure.
5. Then, choose the measure that is the primary category.
6. Click Save.

> [!TIP]
> 
> The verbosity setting also applies to drivers. By changing your story’s verbosity setting, you can adjust the way insights are written. If you use high verbosity, then you'll see more information in brackets. If you use low verbosity, then you’ll get a more concisely written insight about your drivers. For more information, see [Configure Tableau Data Story Settings: Narrative](https://help.tableau.com/current/public/desktop/en-gb/data_stories_narrative.htm).

![Animation of clicking the Settings icon in a Data Story Object, setting dimension drivers, setting metric drivers and saving.](/tableau/current/en-gb/public/desktop/en-gb/Img/data_stories_drivers.gif)