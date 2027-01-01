---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 656bf8e64d464e2712fcf6dede642bae2dcd0b53ff9aa681aaf82f5300e8110f
title: "Data Type Conversion Transformations: Convert Column Types"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_convert_column_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_convert_column_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d98596f998536666330d182123bacf5d62d3f45a9dae872c9634243f82e3eb3
description: The data type of a column determines how you can query that column’s data. For example, you can filter and group by a text or date column, or perform math calculations on a number column. Sometimes, fields are tagged incorrectly. If needed, use the column-type conversion transformations to convert columns to the correct types.
products:
  - Data 360
release: "264"
---
# Data Type Conversion Transformations: Convert Column Types

The data type of a column determines how you can query that column’s data. For example, you can filter and group by a text or date column, or perform math calculations on a number column. Sometimes, fields are tagged incorrectly. If needed, use the column-type conversion transformations to convert columns to the correct types.

- **[Text to Date Transformation: Convert the Column Type](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_transformation_dimensiontodate.htm&release=264.0.0&type=5)**  
    A date column is sometimes tagged as text if it contains unexpected string values or dates in different formats. To use date functionality, such as grouping by month, use the Text To Date transformation to change the Text column type to Date.
- **[Text to Number Transformation: Convert the Column Type](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_transformation_dimensiontomeasure.htm&release=264.0.0&type=5)**  
    To perform a mathematical calculation on the column, such as calculating the average, use the Text To Number transformation to change the Text column type to Number. You can perform mathematical calculations on numeric columns only. Numeric types include the percent data type.
- **[Number to Text Transformation: Convert the Column Type](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_transformation_measuretodimension.htm&release=264.0.0&type=5)**  
    To group and filter by a numeric column, use the Number To Text transformation. You can group and filter by text columns only.