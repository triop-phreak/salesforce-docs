---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf491bff4fd4d0305eeceeb19562977a51427b32cfa680a69f52e5673ec36566
title: "Configure Tableau Data Story Settings: Narrative"
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/data_stories_narrative.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/data_stories_narrative.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28b1d08321a07af0054bccdf9f3325f30aabf9ed4009615e68a64ee0af2d5fca
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Configure Tableau Data Story Settings: Narrative

**Important changes for Tableau Data Stories**

Tableau Data Stories were retired in Tableau Desktop, Tableau Cloud, and Tableau Server in January of 2025 (2025.1). With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/blog/tableau-pulse-and-tableau-ai).

You can customize the narrative settings of your Tableau Data Story. Specifically, you can specify the verbosity and level of analytical detail in your story, and you can add terms that are unique to your data. These settings help you write a story that uses the right language and speaks to the right level of detail for your dashboard.

## Set verbosity

Verbosity specifies the length and analytical detail written in your story. If you choose high, then your story has longer insights with more analytic analysis. If you choose low, then your story is more concise with fewer details.

If you allow viewers to change verbosity, then viewers of published dashboards can change the level of verbosity in the Data Story object. This is helpful when your dashboard is used by a broader audience with viewers who want varying levels of detail from your story.

## Set drilldowns

A drilldown includes two dimensions, and drilldowns describe figures associated with each dimension of your dashboard.

Let's say you have a dashboard that has monthly sales by product category. Your story is configured to write about both the **Time** and **Category** dimensions. In this case, this story includes an insight for each Category that describes its performance in and across the **Time** dimension.

By setting the maximum number of drilldowns, you can control how many insights are included in your story. Drilldown insights are also ranked based on the meaning assigned to the measure characteristics. As the number of drilldowns is reduced, the lowest performing measures (measures that are assigned a Bad meaning) are eliminated.

## Add dimension terms

By adding terms, you can define the way each of your measures and dimensions are labeled and referenced in your story.

1. [Add a Tableau Data Story to a Dashboard](https://help.tableau.com/current/public/desktop/en-us/data_stories_create.htm).
2. From your dashboard, click the Settings icon at the top-left corner of your Data Story object.
3. In the Data Story dialog box, click the Narrative tab.
4. Expand the dimension to see how it will be written about in both singular and plural form.
5. Click Add Term to add another variation for your story to use to describe your dimension.
6. Click Save.

Your story uses (at random) the terms you've added when writing about a dimension.

## Manage measure labels

Similarly to dimensions, you can manage labels used for measures in your story.

1. From the Narrative tab, expand the measure to see its label.
2. Enter the new label that you want used for your measure.
3. Click Save.