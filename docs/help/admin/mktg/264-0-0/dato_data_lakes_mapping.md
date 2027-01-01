---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4a606931bf8e1589ede11d21f1ea52e67da6dc82a85b8e56e985fd47a1fb37a
title: Mapping Granular Data Center Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_lakes_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6887ff63111296b80241eae06d703f655017056848cbb84c5b2a8cf3305edcbf
description: If you uploaded a file or used a technical vendor to create a Granular Data Center data stream, you’re redirected to a mapping preview screen. Here you can verify that your data has been identified correctly, change mapping, add mapping formulas, and more. When data is uploaded to a Granular Data Center data stream, a table is created. The table is dynamic according to the type of loaded data. The type affects the data load options and behavior.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Mapping Granular Data Center Data

If you uploaded a file or used a technical vendor to create a Granular Data Center data stream, you’re redirected to a mapping preview screen. Here you can verify that your data has been identified correctly, change mapping, add mapping formulas, and more. When data is uploaded to a Granular Data Center data stream, a table is created. The table is dynamic according to the type of loaded data. The type affects the data load options and behavior.

There are two types of data: dimension only and dimensions and measurements data.

In the mapping preview stage, if you exceed a certain number of columns, you must scroll to see all rows. Granular data includes many rows and requires much scrolling. The Transpose button allows you to transpose your columns so that they all become separate rows under one column. When you’re in transpose mode you can’t see the actual data relating to these columns, only the column headers and their formulas. You can still click the formula icon to edit the formula of a given header.

- **[Configure the Granular Data Center Table](https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_mapping_config.htm&release=264.0.0&type=5)**  
    A Granular Data Center data stream creates a table automatically. The Granular Data Center table is created within the database and holds the data uploaded by the respective data stream. When querying the Granular Data Center using SQL, the tables are queried and visualized by the names defined in the table. In the mapping screen, you can configure the table’s settings via the Configure tab.
- **[Apply a Header Transformer to a Granular Data Center Table](https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_mapping_transform.htm&release=264.0.0&type=5)**  
    A header transformer customizes the header structure when headers aren’t available. If you leave the table as is, the first row values appear as the column headers.
- **[Add a Field](https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_mapping_add_field.htm&release=264.0.0&type=5)**  
    When you add more dimensions and measurements to the table, you add more columns. All column names appear as display names in the table. The display names are also used to set the system names, which are formatted using SQL standards.