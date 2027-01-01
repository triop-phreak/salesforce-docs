---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa7a38379a68613a38feeb24438c13acfbba371b74a068c8554d39612aeeb7c0
title: Custom CSV Templates for Quote Line Item Imports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_qli_import_custom_csv_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_qli_import_custom_csv_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7817a1c57d011b9221bb203536e463731a6b3e7d4aa2c6084cb2cb792c1772a1
description: Customize the import process to meet specific business needs by creating a custom CSV template. Custom templates support the addition of unique fields while maintaining the structure required for data processing.
products:
  - Revenue Cloud
release: "264"
---
# Custom CSV Templates for Quote Line Item Imports

Customize the import process to meet specific business needs by creating a custom CSV template. Custom templates support the addition of unique fields while maintaining the structure required for data processing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

Update the downloadable CSV template that your sales reps use to import quote line items.

1. Create a CSV file template containing the required headers.
2. [Define a static resource](https://help.salesforce.com/s/articleView?id=platform.pages_static_resources_create.htm&type=5&language=en_US) in Setup and upload the template file.

After creating the static resource, complete these setup tasks.

- Customize the Import Quote Line Items flow and specify the new static resource to make sure that users download the correct file. See [Import Quote Line Items](https://help.salesforce.com/s/articleView?id=ind.qocal_qli_import_user_import_lines_csv.htm&language=en_US).
- [Customize the Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.qocal_qli_import_create_custom_dpe_definition.htm&language=en_US) definition to update the processing logic for the new headers. .

- **[Considerations for Custom CSV Template](https://help.salesforce.com/s/articleView?id=ind.qocal_qli_import_considerations_custom_csv_template.htm&release=264.0.0&type=5)**  
    Download and review the default CSV template headers to determine if a custom version is necessary. If you use custom templates, adhere to these requirements.