---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a63d180f39d6e6374a081bd51e5e31dca7b8e52829793b94d5938e1ede4124c3
title: "Configure Tableau Data Story Settings: Relationships"
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/data_stories_relationships.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/data_stories_relationships.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4492d24c8e4d967487b899cb253c0b0985ec1c18f6542954d52e02922a4663e
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Configure Tableau Data Story Settings: Relationships

**Important changes for Tableau Data Stories**

Tableau Data Stories were retired in Tableau Desktop, Tableau Cloud, and Tableau Server in January of 2025 (2025.1). With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/blog/tableau-pulse-and-tableau-ai).

The Relationships setting allows you to assign relationships between measures in a Tableau Data Story that has multiple measures. To configure Relationships, your story must have one dimension and multiple measures. For more information, see [Create Custom Measure Relationships in Your Tableau Data Story](https://help.tableau.com/current/public/desktop/en-us/data_stories_relationship_story.htm).

There are two types of relationships:

- Actual vs. Benchmark
- Current/Most Recent vs Previous Period

Use Actual vs. Benchmark when you want to know if you're performing above or below your performance benchmarks, for example, when performing quota reporting. This type of relationship is also helpful for identifying data points that require additional analysis because they're significantly above or below your benchmark. To use Actual vs. Benchmark, the measures you're comparing must have the same value type.

Use Current/Most Recent vs. Previous Period when you want to see if your key performance indicators (KPIs) are increasing, decreasing, or remaining consistent over time. To use Current/Most Recent vs. Previous Period, you must use a discrete story type. For more information, see [Choose the Right Story Type for Your Tableau Desktop Data Story](https://help.tableau.com/current/public/desktop/en-us/data_stories_story_types.htm).

Additionally, you can use Actual vs. Benchmark and Current/Most Recent vs. Previous Period relationships simultaneously. Measures in your viz that aren't part of the configured relationships are written about in separate paragraphs.

## Create Actual vs. Benchmark relationship for continuous or discrete stories

Use the Actual vs. Benchmark relationship when one measure is a benchmark for other measures. For example, you could compare actual sales to a sales target, so your story writes insights about whether you outperformed or underperformed your goal. When you use this type of relationship, the story removes unnecessary content and focuses on what's most important–comparing a metric to its associated benchmark.

1. [Add a Tableau Data Story to a Dashboard](https://help.tableau.com/current/public/desktop/en-us/data_stories_create.htm).
2. From your dashboard, click the Settings icon at the top-left corner of your Data Story object.
3. In the Data Story dialog box, click the Relationships tab.
4. Check the box for Actual vs. Benchmark.
5. First, select the measure that is the benchmark.
6. Then, select the measure that you want to compare against the benchmark.
7. Click Save.

## Create Current/Most Recent vs. Previous Period relationship

Use the Current/Most Recent vs. Previous Period relationship to compare the performance of two measures over a period. For example, you could compare two products to see which product generated the most revenue over the last year.

1. [Add a Tableau Data Story to a Dashboard](https://help.tableau.com/current/public/desktop/en-us/data_stories_create.htm).
2. From your dashboard, click the Settings icon at the top-left corner of your Data Story object.
3. In the Data Story dialog box, click the Relationships tab.
4. Check the box for Current/Most Recent vs. Previous Period.
5. First select the measure for the previous period.
6. Then, select the measure for the current period.
7. Enter the label for the period that you're measuring, for example, year.
8. Choose the number of periods to measure.
9. Click Save.