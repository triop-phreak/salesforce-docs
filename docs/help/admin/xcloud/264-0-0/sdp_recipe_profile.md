---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a1cbc04479c43ac42685835b5ec4ddf612ef290ad1937e0d146611c262d7797
title: Profile Columns to Understand Data in a Data Prep Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_recipe_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb9559fb99c8c593465c865514004024a80c32cdfb3e88f304811e60a2c0284e
description: In Salesforce Data Pipelines, run column profiling on sample data to estimate key stats about columns, such as the frequency of values and percent of columns with missing values. Column profiling is especially useful when you are combining data from different sources, where inconsistencies are often introduced. Column profiles are available only for columns shown in preview.
products:
  - Cross Cloud
release: "264"
---
# Profile Columns to Understand Data in a Data Prep Recipe

In Salesforce Data Pipelines, run column profiling on sample data to estimate key stats about columns, such as the frequency of values and percent of columns with missing values. Column profiling is especially useful when you are combining data from different sources, where inconsistencies are often introduced. Column profiles are available only for columns shown in preview.

Column profiling works on the latest available data, except when you profile columns from a connected object. If you profile a column from a connected object, the profile can be based on outdated sample data. The sample doesn’t include changes to the connected object data within the last 24 hours. The sample data for a connected object updates when you run data sync and the sample data is more than 24 hours old. For example, if the data sync just ran, but your sample data isn’t more than 24 hours old, the sample data isn’t updated right away.

To run a column profile, select the column in the Preview or Columns tab, and then click ![Column profile button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_profileColumn.png). The Profile tab shows different results based on the data type of the column. Use the results to understand the shape of the data and identify potential data quality issues. The statistics provided for column profiles are based on sample rows, not all rows in the recipe.

![Column profile pane in recipe](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_profileColumn.png)

The Profile tab shows the following information.

- Valid values—Valid values are values that aren’t missing.
- Missing values—Missing values, which include nulls and empty strings (””), can lead to skewed calculations. For more information, see [Handle Missing Values](https://help.salesforce.com/s/articleView?id=sf.bi_integrate_missing_value_handling.htm&language=en_US).
- Zero values—For measures, the column profile shows the count of zeroes.
- Frequent values—The Frequent Values chart shows the top dimension values by count (based on the sample), sorted in descending order. To see the percentage of the sample total, hover over a bar. In the following example, Florida (FL) represents 8.7% of all sample values in the Billing State/Province column.
    
    ![The FL value represents 8.7% of all sample values.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_columnProfile_dimValuePercentage.png)
- Histogram—The histogram shows the shape of the sample data for measure and date columns. _Shape_ refers to the distribution of the data over equal-length ranges. Use the histogram to understand the shape of the data and identify outliers. Outliers are important because they can distort calculation results. For a measure column profile, the histogram shows the count of rows, maximum value, minimum value, median value, and average value for each range. To see the percentage of the sample total, hover over a bar. For a date column profile, the histogram shows the count of rows for the selected date grouping. You can group by different time frames, including Year-Month, Year-Quarter, Year, Quarter, and Month.
    
    ![The column profile for Close Date shows the count of dates for Year and Month.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_columnProfile_date.png)

The Attributes tab shows the label, API name, and data type of the selected column. For measure columns, it also shows the scale. For dimension columns, it also indicates whether the column contains multiple values.

![The profile shows the API name, column type, and whether the column contains multiple values.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_profileResults.png)