---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 753e16fb123903e53c86eebaea45079953527f7e93d3fbd8614ce0518f8ed6ed
title: File Formats in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_file_formats.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_file_formats.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43371af3f9ef43fa5211f400660d1f95ee929be6347ead1c5807a4341878f453
description: B2C Commerce accepts only XML import files that conform to the B2C Commerce schema files. B2C Commerce no longer supports preprocessing comma-separated value (CSV) files.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# File Formats in B2C Commerce

B2C Commerce accepts only XML import files that conform to the B2C Commerce schema files. B2C Commerce no longer supports preprocessing comma-separated value (CSV) files.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Scripts that use the `CSVFileReader` class can translate CSV to XML. But to process .csv files into the required XML format, use a third-party program instead. A .NET or Java platform with plenty of memory allocated to processing transforms files faster and more efficiently. B2C Commerce always exports files in XML format, except for coupon codes, which export to CSV format.

## File Transfer

Before you can import a file, transfer it from a merchant system to a B2C Commerce instance. After you export a file, transfer it from the B2C Commerce instance to your backend system.

Transfer files by using WebDAV, FTP, or HTTPS. B2C Commerce doesn't support FTPS (FTP over SSL/TLS) for integrating external systems.

## Site Import .zip File Format

To create a .zip file for B2C Commerce import by using Site Import/Export, first create a folder.

Inside the folder, add the XML files you want to import. Give each XML file the standard name for its object type, and check that the file conforms to the schema for that object type.

Also add a text file that contains version information in this format:

```
###########################################
# Generated file, do not edit.
# Copyright (c) 2022 by Salesforce, Inc.
###########################################
22.5.0
```

Compress the folder and give it the same name as the folder it contains.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If you use a Mac, compress the folder on the command line and don't use the Compress Folder functionality in the right-click menu. B2C Commerce treats compressed folders as an invalid format.

## Data Validation in B2C Commerce

Business Manager automatically validates XML files that you import manually against the B2C Commerce schema. If you create a custom pipeline to import the file, include the ValidateXML pipelet to validate the XML import file.

Most B2C Commerce schemas specify all the elements in the schema as optional. Because the elements are optional, you can include only the elements that you want in each feed. However, with a few exceptions, B2C Commerce doesn't validate dependencies between elements.

For example, if you import category assignments for categories that don't exist, the import ignores those assignments and reports them in the log.

#### See Also

- [Import Modes in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_import_modes.htm&release=264.0.0&type=5 "The import mode defines how B2C Commerce interprets every object in an import feed. Import modes apply to all B2C Commerce schema import files.")
- [Data Import Planning in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_data_files_for_import.htm&release=264.0.0&type=5 "After you document the data structure and scope, map existing data to the B2C Commerce format and plan exports back to the merchant's systems.")