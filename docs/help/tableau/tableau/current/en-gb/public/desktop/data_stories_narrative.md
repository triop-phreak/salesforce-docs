---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc97d317882cc5cd29ce40102862679c22e845a5152eb3fb02d32c394e70d2fd
title: "Configure Tableau Data Story Settings: Narrative"
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/data_stories_narrative.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/data_stories_narrative.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3a9838165b54ae54c48a7c0cf966685be3958f07bdeacc65996fb9d0df03ecc
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Configure Tableau Data Story Settings: Narrative

**Important changes for Tableau Data Stories**

Tableau Data Stories were retired in Tableau Desktop, Tableau Cloud and Tableau Server in January of 2025 (2025.1). With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/en-gb/blog/tableau-pulse-and-tableau-ai).

You can customise the narrative settings of your Tableau Data Story. Specifically, you can specify the verbosity and level of analytical detail in your story, and you can add terms that are unique to your data. These settings help you write a story that uses the right language and speaks to the right level of detail for your dashboard.

## Set verbosity

Verbosity specifies the length and analytical detail written in your story. If you choose high, your story has longer insights, with more analytic analysis. If you choose low, your story is more concise, with fewer details.

If you allow viewers to change verbosity, viewers of published dashboards can change the level of verbosity in the Data Story object. This is helpful when your dashboard is used by a broader audience with viewers who want varying levels of detail from your story.

## Set drilldowns

A drilldown includes two dimensions, and drilldowns describe figures associated with each dimension of your dashboard.

Let's say you have a dashboard that has monthly sales by product category. Your story is configured to write about both the **Time** and **Category** dimensions. In this case, this story includes an insight for each Category that describes its performance in and across the **Time** dimension.

By setting the maximum number of drilldowns, you can control how many insights are included in your story. Drilldown insights are also ranked based on the meaning assigned to the measure characteristics. As the number of drilldowns is reduced, the lowest performing measures (measures that are assigned a Bad meaning) are eliminated.

## Add dimension terms

By adding terms, you can define the way each of your measures and dimensions are labelled and referenced in your story.

1. [Add a Tableau Data Story to a Dashboard](https://help.tableau.com/current/public/desktop/en-gb/data_stories_create.htm).
2. From your dashboard, click on the Settings icon in the top-left corner of your Data Story object.
3. In the Data Story dialog box, click on the Narrative tab.
4. Expand the dimension to see how it will be written about in both singular and plural form.
5. Click Add Term to add another variation for your story to use to describe your dimension.
6. Click Save.

Your story uses (at random) the terms you’ve added when writing about a dimension.

## Manage measure labels

Similarly to dimensions, you can manage labels used for measures in your story.

1. From the Narrative tab, expand the measure to see its label.
2. Enter the new label that you want used for your measure.
3. Click Save.