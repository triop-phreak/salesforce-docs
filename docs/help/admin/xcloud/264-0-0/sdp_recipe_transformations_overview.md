---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8961cc11b9591cac4a19c544ba7ec3a513982c1683f4d90b6936fb4e472f43a9
title: Transformations for Data Prep Recipes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_recipe_transformations_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transformations_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74ff1a48a0c75ba8d7b474cb7d950fbd9c0ee7a6a3d2d9cdbf0a4332a0d733ef
description: In Salesforce Data Pipelines, Data Prep provides transformations that allow you to prepare, clean, and transform your data. For example, you can use a transformation to create a calculated column based on a formula. You add transformations inside a Transform node. You can string together multiple transformations to manipulate data sequentially.
products:
  - Cross Cloud
release: "264"
---
# Transformations for Data Prep Recipes

In Salesforce Data Pipelines, Data Prep provides transformations that allow you to prepare, clean, and transform your data. For example, you can use a transformation to create a calculated column based on a formula. You add transformations inside a Transform node. You can string together multiple transformations to manipulate data sequentially.

- **[Bucket Transformations: Categorize Column Values](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transformations_bucket.htm&release=264.0.0&type=5)**  
    With Salesforce Data Pipelines's Data Prep, you can bucket your numbers, text, and date fields to group and organize data.
- **[Cluster Transformation: Segment Your Data](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transformation_cluster.htm&release=264.0.0&type=5)**  
    In Salesforce Data Pipelines, use the Cluster transformation in a Data Prep recipe to segment rows of data into distinct clusters based on common characteristics. For example, you can cluster accounts based on number of employees, numerical rating, and annual revenue. Using the clusters, you can identify products and services to upsell to each account based on other accounts in the same cluster, apply different service handling or marketing campaigns based on cluster, or define different metrics and KPIs for analysis.
- **[Data Type Conversion Transformations: Convert Column Types](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_convert_column_types.htm&release=264.0.0&type=5)**  
    In Salesforce Data Pipelines, the data type of a dataset column determines how you can query that column’s data. For example, you can filter and group by a text or date column, or perform calculations on a number column. When you load data into a dataset, CRM Analytics sometimes tags a dataset field with the wrong type. If needed, use the column-type conversion transformations in a Data Prep recipe to convert columns to the correct types.
- **[Date and Time Transformations: Calculate on Date Fields](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transformation_date_and_time.htm&release=264.0.0&type=5)**  
    In Salesforce Data Pipelines, your date fields are key to understanding trends over time or keeping teams aware of upcoming milestones and deadlines. Use the Date and Time transformations to calculate based on dates or make them more helpful to your analysis. With the `Now` option, you can insert a column with the current date and time in a specified format. Use `Date Difference` to calculate the duration between two selected date columns as days, months, or years. And use the `Add or Subtract Days or Months` function to add or subtract days or months from a date column.
- **[Detect Sentiment Transformation: Determine the Sentiment of Text](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transformation_detectsentiment.htm&release=264.0.0&type=5)**  
    In Salesforce Data Pipelines, text fields show valuable information such as product reviews and social media posts. Use the Detect Sentiment transformation in a Data Prep recipe to quickly categorize text into sentiments. Choose whether you want sentiment results as a decimal value on a 5-point scale, with 5 as the most positive, or as labels of Positive, Negative, and Neutral. For example, detect the sentiment of survey responses to evaluate how customers feel about your product support. If more than a certain percentage—say 30%—of the comments are negative, escalate the feedback to support management..
- **[Drop Columns Transformation: Drop Columns from the Recipe](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transformation_dropcolumns.htm&release=264.0.0&type=5)**  
    In Salesforce Data Pipelines, Drop unwanted columns from a Data Prep recipe. For example, you can add a Drop Columns transformation after a Formula transformation to drop input columns used for a calculated column.
- **[Discovery Predict Transformation: Get Einstein Discovery Predictions](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transformation_einsteinpredict.htm&release=264.0.0&type=5)**  
    In Salesforce Data Pipelines, use the Discovery Predict transformation to populate your datasets with predictive and prescriptive intelligence. When you run a Data Prep recipe with a Discovery Predict node, Einstein calculates and saves predicted outcomes on a row-by-row basis. You can optionally store descriptions of top predictors and improvements. With the Discovery Predict node, you can quickly evaluate predictions across a large set of data, assess multiple models before deploying them into production, and aggregate this information in a dashboard.
- **[Extract Transformation: Get a Date Component](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transformation_date_extract.htm&release=264.0.0&type=5)**  
    In Salesforce Data Pipelines, use the Extract transformation in a Data Prep recipe to pull a selected component from a date field into a new field. For example, extract the hour component from the Case Created Date column to analyze case creation by hour of the day.
- **[Edit Attributes Transformation: Change the Column Names and Value Formats](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transformation_editattributes.htm&release=264.0.0&type=5)**  
    In Salesforce Data Pipelines, to make column names more descriptive and apply consistent formats to column values, use the Edit Attributes transformation in a Data Prep recipe. You can set the labels and API names of all columns. You can also set the precision and scale for number columns, character length for text columns, and date formats for date columns.
- **[Flatten Transformation: Flatten Hierarchies](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transformation_flatten.htm&release=264.0.0&type=5)**  
    In Salesforce Data Pipelines, the Flatten transformation flattens hierarchical data. For example, you can flatten the Salesforce role hierarchy to implement row-level security on a dataset based on the role hierarchy.
- **[Format Dates Transformation: Standardize the Date Format in a Column](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transformation_formatdates.htm&release=264.0.0&type=5)**  
    In Salesforce Data Pipelines, if a text column contains dates in different formats, use the Format Dates recipe transformation in a Data Prep recipe to standardize the format for all dates in the column. A consistent format enables you to correctly filter and group records by date, including filtering by date component, such as month. It also ensures you can successfully convert the column type from text to date. Optionally, you can convert the column type from Text to Date.
- **[Formula Transformation: Create a Calculated Column Based on an Expression](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transformation_formula.htm&release=264.0.0&type=5)**  
    In Salesforce Data Pipelines, create a column in a Data Prep recipe that displays values based on a formula calculation. The calculation can include input from other fields in the same row or across rows. For example, you can create a Profit column based on input from Revenue and Cost columns. Enter formulas in EA-SQL format. EA-SQL is a collection of standard and custom functions for numeric, string, and date data.
- **[Predict Missing Values Transformation: Fill In Missing Values](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transformation_predictmissingvalues.htm&release=264.0.0&type=5)**  
    In Salesforce Data Pipelines, use the Predict Missing Values transformation in a Data Prep recipe to complete your data by filling in missing values in a text column. Salesforce Data Pipelines Intelligently predicts values based on values in other strongly correlated columns in your data.
- **[Split Transformation: Break Up Column Values](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transformation_split.htm&release=264.0.0&type=5)**  
    In Salesforce Data Pipelines, you can split the strings in a text column into two values by specifying a delimiter. To split column values into more than two parts, add multiple instances of the Split transformation. For instance, you can use 3 Split transformations in a Data Prep recipe to split the full address into the following components: street address, city, state, and zip code.
- **[Time Series Forecasting Transformation: Forecast Measures](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transformation_timeseriesforecasting.htm&release=264.0.0&type=5)**  
    In Salesforce Data Pipelines, make decisions today based on forecasts about tomorrow with time series forecasting. A time series forecast takes an ordered series of points and intelligently forecasts the next values. For example, estimate units sold for the next 4 quarters based on the last 5 years of sales. Use the Time Series Forecasting transformation in a Data Prep recipe to run forecasts based on historical data and seasonality.
- **[Connect and Reorganize Nodes or Branches in a Recipe](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_connect_nodes_and_branches.htm&release=264.0.0&type=5)**  
    In Salesforce Data Pipelines, connect disconnected nodes or branches to join or append data from any node to any other node in a Data Prep recipe. You can also create a branch at an intermediate node, and join or append it to another path in the recipe.
- **[Copy and Paste a Recipe](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_copy_paste.htm&release=264.0.0&type=5)**  
    In Salesforce Data Pipelines, use the toolbar or keyboard shortcuts to copy and paste nodes within a single recipe or across multiple ones. To use this feature, enable clipboard access permissions in your browser.
- **[Keyboard Shortcuts for Building Data Prep Recipes](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_keyboard_shortcuts.htm&release=264.0.0&type=5)**  
    Perform basic actions from your keyboard in Salesforce Data Pipelines.