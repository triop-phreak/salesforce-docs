---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 021120092d33a8ca6e6406209dfbd56185bff0a6c59dbc65ffd46a08950668e2
title: "Data Type Conversion Transformations: Convert Column Types"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_recipe_convert_column_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_convert_column_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e7be425bd405549bbc78ae0bf728427595dc4c23d14b5596d9a65606655b0d9
description: In CRM Analytics, the data type of a dataset column determines how you can query that column’s data. For example, you can filter and group by a text or date column, or perform calculations on a number column. When you load data into a dataset, CRM Analytics sometimes tags a dataset field with the wrong type. If needed, use the column-type conversion transformations in a Data Prep recipe to convert columns to the correct types.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Data Type Conversion Transformations: Convert Column Types

In CRM Analytics, the data type of a dataset column determines how you can query that column’s data. For example, you can filter and group by a text or date column, or perform calculations on a number column. When you load data into a dataset, CRM Analytics sometimes tags a dataset field with the wrong type. If needed, use the column-type conversion transformations in a Data Prep recipe to convert columns to the correct types.

- **[Text to Date Transformation: Convert the Column Type](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_transformation_dimensiontodate.htm&release=264.0.0&type=5)**  
    When you load data into a dataset, CRM Analytics tags a date column as a text (dimension) if it contains unexpected string values or dates in different formats. To use date functionality, such as grouping by month, use the Text To Date transformation to change the Text column type to Date.
- **[Text to Number Transformation: Convert the Column Type](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_transformation_dimensiontomeasure.htm&release=264.0.0&type=5)**  
    When you load data into a dataset, CRM Analytics tags a number (measure) column as text (a dimension) if it contains unexpected strings or characters. To perform a calculation on the column, such as calculating the average, use the Text To Number transformation to change the Text column type to Number. You can perform calculations on number columns only.
- **[Number to Text Transformation: Convert the Column Type](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_transformation_measuretodimension.htm&release=264.0.0&type=5)**  
    When you load data into a dataset, CRM Analytics tags a text (dimension) column as a number (measure) column if it contains only numbers. For example, CRM Analytics tags a numerical Room Number column as the number type, even though it’s text that identifies rooms. To group and filter by a number column, use the Number To Text transformation to change a Number column type to Text. You can group and filter by text columns only.