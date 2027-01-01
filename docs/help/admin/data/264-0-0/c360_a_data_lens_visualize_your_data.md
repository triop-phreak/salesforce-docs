---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afcdf05a9e7c34d2edcfdd2f879d7cf3dc50428d8de503a6da5782b9aed5b3cf
title: Visualize Your Data with Data Lens
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_lens_visualize_your_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_lens_visualize_your_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51ff1321b0f9eacff0b8b49bc04dacc2360e8996231263276e330f7b428dc0de
description: Data Lens provides you with an intuitive and interactive environment for in-depth data exploration and visualization. Moving beyond static reports, you can directly interact with your data to reveal hidden, valuable insights and patterns.
products:
  - Data 360
release: "264"
---
# Visualize Your Data with Data Lens

Data Lens provides you with an intuitive and interactive environment for in-depth data exploration and visualization. Moving beyond static reports, you can directly interact with your data to reveal hidden, valuable insights and patterns.

With Data Lens, you can:

- Analyze Distributions: Understand the spread of values to identify patterns and outliers.
- Explore Relationships: Discover connections between related data points.
- Examine Row Details: Validate summarized data by reviewing individual rows.
- Pinpoint Nulls: Identify missing values within your datasets.
- Categorize Unique Values: Classify data by recognizing distinct entries.
- Understand Data Types: Determine the assigned data type for each field.
- Streamline Your View: Hide or show fields to optimize your data perspective.

Data Lens provides these user interface features within Segments, Data Lake Objects, and Data Model Objects tabs, and in SQL Insights Builder for calculated insights.

- Profile View: Shows data columns as colored bars, summarizing data distributions, values, and nulls. You can click values to include/exclude or highlight relationships.
- Data Grid View: A spreadsheet-like view for viewing row-level details. Synchronized with the profile pane for consistency.
- List View: Show or hide fields to streamline your view.

## Data Governance

Data Lens operates by leveraging the existing query layer to preview data, ensuring adherence to established security protocols. Data Lens respects policies such as dynamic PII masking, which is applied at the time of the query. This means only the masked version of the data is displayed in the Data Lens preview, while the raw, unmasked data remains secure in its original location. This approach ensures sensitive information is protected from unauthorized viewing during data exploration and preview, aligning with strict data governance and compliance requirements.

- **[Billing Considerations for Data Lens](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_lens.htm&release=264.0.0&type=5)**  
    Data Lens uses the Data 360 query layer to fetch and display live data previews, which consumes credits from your Data Services or Flex Credits consumption card.