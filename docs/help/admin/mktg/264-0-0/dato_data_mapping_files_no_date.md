---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a654ac8b040ba11f12ccd52b9ea514d7727c9641c5ee0ed51ae826d13c3f3a0
title: Mapping a File With No Date Column
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_mapping_files_no_date.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_mapping_files_no_date.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8073e80404b07acc6760173644533ca9db42a5f9dd4c8abc4a67603a5c29f74d
description: To map a file with measurement data in Marketing Cloud Intelligence Platform, the file must contain a date column. The platform automatically identifies and pulls date information. If a date isn’t included the file can’t be uploaded.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Mapping a File With No Date Column

To map a file with measurement data in Marketing Cloud Intelligence Platform, the file must contain a date column. The platform automatically identifies and pulls date information. If a date isn’t included the file can’t be uploaded.

In some cases, the date appears in the file name. For example, a file named ‘File\_06-01-2022’ contains a date in the file name but not as a date column in the data. To use the file name as a date column, you can apply a formula to the file and extract the date from the file name.

- **[Extracting a Date From the File Name](https://help.salesforce.com/s/articleView?id=mktg.dato_data_mapping_extracting_date_filename.htm&release=264.0.0&type=5)**  
    If your file includes a date in the file name but not in the file itself, you can extract the date field from the file name and use it as the date field.
- **[Adding a Date in the Mapping Process](https://help.salesforce.com/s/articleView?id=mktg.dato_data_mapping_adding_date_in_mapping.htm&release=264.0.0&type=5)**  
    If your file doesn’t include a date in any of the fields, you can add a date in the mapping process, without having an existing date field in your file.