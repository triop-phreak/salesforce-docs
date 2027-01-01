---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cd48f839f00601b1161f9ff7d956023517eeba0affb2b80f9e755b98efc9b76
title: Quote Line Item Import Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_qli_import_extend_functionality.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_qli_import_extend_functionality.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25e2b6797b90d973af995b07225100caca7f5a65f1232d6a55695f525e613306
description: The default import setup supports data entry for standard, commonly used fields. Customize the import process to meet unique business requirements by adding custom fields, modifying the import flow, or changing the processing logic.
products:
  - Revenue Cloud
release: "264"
---
# Quote Line Item Import Extension

The default import setup supports data entry for standard, commonly used fields. Customize the import process to meet unique business requirements by adding custom fields, modifying the import flow, or changing the processing logic.

- **[Custom CSV Templates for Quote Line Item Imports](https://help.salesforce.com/s/articleView?id=ind.qocal_qli_import_custom_csv_template.htm&release=264.0.0&type=5)**  
    Customize the import process to meet specific business needs by creating a custom CSV template. Custom templates support the addition of unique fields while maintaining the structure required for data processing.
- **[Considerations for Customizing the Quote Line Item Import Flow](https://help.salesforce.com/s/articleView?id=ind.qocal_qli_import_considerations_customize_flow.htm&release=264.0.0&type=5)**  
    When users select import lines, Transaction Management uses a flow to provide options for downloading a CSV template and uploading a CSV file for processing. Review these requirements and limits to customize the import flow effectively.
- **[Customize Data Processing Engine Definitions for Quote Line Item Imports](https://help.salesforce.com/s/articleView?id=ind.qocal_qli_import_create_custom_dpe_definition.htm&release=264.0.0&type=5)**  
    Modify the Data Processing Engine definition if you want users to import custom fields. Transaction Management uses this definition to process quote line items after a user uploads a CSV file.