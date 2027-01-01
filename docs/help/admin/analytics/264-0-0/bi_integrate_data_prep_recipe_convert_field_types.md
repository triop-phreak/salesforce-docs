---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d55ba5d9b13ba64df084e8d080faa1170fad2c92049fadc11d993d98aa3f044
title: Convert Field Types in a Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_data_prep_recipe_convert_field_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_convert_field_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c7ce5d86ae5905ccd34ff85c2220a7a1d5ea168d3859380d9d106b86d2ead39
description: The type assigned to a dataset field determines how you can query that field’s data. For example, you can filter and group by a dimension or date field, or perform math calculations on a measure field. When you load data into a dataset, CRM Analytics sometimes tags a dataset field with the wrong type. If needed, convert fields to the correct types.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Convert Field Types in a Recipe

The type assigned to a dataset field determines how you can query that field’s data. For example, you can filter and group by a dimension or date field, or perform math calculations on a measure field. When you load data into a dataset, CRM Analytics sometimes tags a dataset field with the wrong type. If needed, convert fields to the correct types.

- **[Convert a Dimension Field Type to Date](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_todate.htm&release=264.0.0&type=5)**  
    When you load data into a dataset, CRM Analytics tags a date field as a dimension if it contains unexpected string values or dates in different formats. To use date functionality, such as grouping by month, use the To Date transformation to change the dimension field type to date.
- **[Convert a Dimension Field Type to Measure](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_convert_dim_to_measure.htm&release=264.0.0&type=5)**  
    When you load data into a dataset, CRM Analytics tags a measure field as a dimension if it contains unexpected strings or characters. To use measure functionality, such as calculating the average, use the To Measure transformation to change the dimension field type to measure.
- **[Convert a Measure Field Type to Dimension](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_convert_measure_to_dimension.htm&release=264.0.0&type=5)**  
    When you load data into a dataset, CRM Analytics tags a dimension field as a measure if it contains only numbers. For example, CRM Analytics tags a numerical Room Number field as a measure, even though it’s actually a dimension that identifies rooms. To use dimension functionality, such as grouping and filtering by dimension fields, use the To Dimension transformation to change the measure field type to dimension.