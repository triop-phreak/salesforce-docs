---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca0f7fe1661531bb01322254eaf80fc85647de9f77955e61cc38c9f85bbb16f1
title: Choose the Right Story Type for Your Tableau Data Story
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/data_stories_story_types.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/data_stories_story_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df67b552cf780f4e59ad060c78969c5b873c6e14c568ca47a81ee53cf03decc5
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Choose the Right Story Type for Your Tableau Desktop Data Story

**Important changes for Tableau Data Stories**

Tableau Data Stories were retired in Tableau Desktop, Tableau Cloud and Tableau Server in January of 2025 (2025.1). With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/en-gb/blog/tableau-pulse-and-tableau-ai).

When you [Add a Tableau Data Story to a Dashboard](https://help.tableau.com/current/public/desktop/en-gb/data_stories_create.htm), it’s important to choose the right type of story for your data. Do you want your story about trends over time? Or do you want your story about two values that you’re comparing? To help you tell the right story, this topic describes the different types of stories, including an example of each story type.

## Continuous

Continuous stories are best for analysing trends or progress over time.

When you create a continuous story, it includes content for performance, segments, volatility and trend lines. The story also includes contribution analysis and correlation for stories that use more than one dimension. To use a continuous story, your worksheet must have:

- 1 dimension that has between 1–10 measures
- 2 dimensions and up to 3 measures

The following example is a continuous story for a line chart that has a single dimension and multiple measures:

![Three line charts with a continuous story example](/tableau/current/en-gb/public/desktop/en-gb/Img/data_stories_continuous.png)

## Discrete

Discrete stories are best for comparing values and understanding the distribution of data in each value. When you create a discrete story, the story includes content about the distribution and groupings or clusters across the data. And the story includes contribution analysis for worksheets that use multiple dimensions.

Consider using a discrete story when you want to:

- Understand drivers of your key performance indicators (KPIs) in sales reports.
- Identify and understand outliers quickly during data discovery.
- Identify trends that aren’t easily observable in the visual when performing an audit.
- Uncover complex utilisation insights instantly for geographic analysis.
- Identify and call out key relationships, for example, between sales and profit.

To use a discrete story, your worksheet must have:

- 1 dimension that has between 1–10 measures
- 2 dimensions and up to 3 measures

The following example is a discrete story for a bar chart that has a single dimension and two measures:

![A bar chart with a discerete story example](/tableau/current/en-gb/public/desktop/en-gb/Img/data_stories_discrete.png)

## Percentage of whole

Percent-of-whole stories are best for pie charts. To use a percent-of-whole story, your worksheet must have:

- 1 dimension
- 1 measure

The following example is a percent-of-whole story that uses a pie chart with a single dimension and a single measure:

![A pie chart with a percent-of-whole story example](/tableau/current/en-gb/public/desktop/en-gb/Img/data_stories_percent.png)

## Scatter plot

Scatter plot stories are best for understanding the relationship between two measures. When you create a scatter plot story, the story includes content about the relationship (regression) between two measures. And the story includes content about groups (clusters) within the data, when they exist.

Consider using a scatter plot story when you want to:

- Call out relationships between two measures to identify impact (regression analysis).
- Identify and understand outliers that are above or below defined thresholds.
- Analyse how your data is distributed.

To use a scatter plot story, your worksheet must have:

- 1 dimension
- 2 or 3 measures

**Note:** When you create your scatter plot story, the first measure you select is treated as the independent variable and the second measure is the dependent variable.

The following example is a scatter plot story that uses a scatter plot that has a single dimension and two measures:

![A scatter plot chart with a scatter plot story example](/tableau/current/en-gb/public/desktop/en-gb/Img/data_stories_scatter.png)