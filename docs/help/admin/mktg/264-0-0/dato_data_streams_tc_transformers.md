---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adf23f16ddea83e3f91632cad80ff5326ef453f5a929a2ff1b1f5b36b54c93da
title: Transformers in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_tc_transformers.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_tc_transformers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54e115d8dd71c09a8ebec595611c7764f64d6d132ecaf54d9478a4bd5aaf96da
description: Transformers are a set of configurations applied to files that are uploaded into Marketing Cloud Intelligence. Transformers are used to alter the structure of the data files in order to pull the exact data sets you need. They instruct the platform as to what data table must be extracted from your source file allowing you to manipulate the file structure.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Transformers in Marketing Cloud Intelligence

Transformers are a set of configurations applied to files that are uploaded into Marketing Cloud Intelligence. Transformers are used to alter the structure of the data files in order to pull the exact data sets you need. They instruct the platform as to what data table must be extracted from your source file allowing you to manipulate the file structure.

For example, if your source file contains extra or missing information— missing headers, multiple sheets, and extra rows or columns. The transformers allow you to manipulate the file structure, for example inserting a default header where it’s missing so that data is pulled correctly. Transformers are applied during the preview source step when creating or editing a TotalConnect data stream. Four transformers are applied to your data automatically: File, Table, Headers, and Totals. Add additional transformers for more advanced file structure manipulations.

- **[Apply File Transformers in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_tc_transformers_apply.htm&release=264.0.0&type=5)**  
    Use file transformers when you want to transform a file that has special characteristics like uncommon delimiters, multiple sheets, or specific file encoding. For example, if a file uses ~~ as the delimiter instead of a comma or a tab, use the file transformer to specify the custom delimiter so that you can map the file correctly.
- **[Apply Table Transformers in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_tc_transformers_table_apply.htm&release=264.0.0&type=5)**  
    The table transformer enables you to customize a table’s start and end rows and columns.
- **[Apply Header Transformers in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_tc_transformers_header_apply.htm&release=264.0.0&type=5)**  
    If you want to customize the header structure when headers aren’t available or span multiple rows, you can use a header transformer. For example, if a file has a two-line header that must be combined into one row.
- **[Total Rows Transformers in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_tc_transformers_totals.htm&release=264.0.0&type=5)**  
    Use the total rows transformer when you want to change the default behavior of Marketing Cloud Intelligence to strip out “totals” rows from all files. For example, if a file has non-additive measurements, and you want only the totals row mapped, use this transformer.
- **[Transpose Transformers in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_tc_transformers_transpose.htm&release=264.0.0&type=5)**  
    Use a transpose transformer when you want to reconstruct a flat-file format by translating columns of data into rows. For example, if a file has three conversion types in three separate columns that you want to aggregate into “total conversions,” they must be transposed into rows from columns. A column of data in a flat-file corresponds to a field that could be mapped in the Marketing Cloud Intelligence data model. So anytime you can streamline the number of potential mapped fields, you free up fields that can be used for other dimensions or measurements. After transpose settings are set for a data stream, new files uploaded to the data stream automatically inherit the predefined pattern that was specified upon initial integration.
- **[Apply Unnest Transformers in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_tc_transformers_unnest_apply.htm&release=264.0.0&type=5)**  
    The unnest transformer enables you to transform concatenated values into separate rows. The measurement values linked to the nested row are duplicated to each new row. For example, If there are three values, comma-separated, and one field must be broken out into individual rows of data, this transformer creates individual rows for each value in that field.
- **[Apply Pivot Transformers in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_tc_transformers_pivot_apply.htm&release=264.0.0&type=5)**  
    The pivot transformer can transform values from selected columns into new individual columns, which then contain aggregated values for the measurements.
- **[Apply PGP/GPG Decryptor Transformers in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_tc_transformers_decrypt_apply.htm&release=264.0.0&type=5)**  
    You can use the PGP/GPG transformer when you want to decrypt uploaded encrypted files with a PGP/GPG decrypting tool.
- **[Apply Data Transformer in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_tc_transformers_data_apply.htm&release=264.0.0&type=5)**  
    Select the data transformer checkbox to manipulate actual data contained in the files you upload.