---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd05cfa5da23e74c9ff58a85778ff3bdb7ce89c623664ea7a5e98d36fa8b16a9
title: Considerations for Customizing the Quote Line Item Import Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_qli_import_considerations_customize_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_qli_import_considerations_customize_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bc5414fb1e51bb61f61c6beb3de0def703cadd614787717a646c83a33e59020
description: When users select import lines, Transaction Management uses a flow to provide options for downloading a CSV template and uploading a CSV file for processing. Review these requirements and limits to customize the import flow effectively.
products:
  - Revenue Cloud
release: "264"
---
# Considerations for Customizing the Quote Line Item Import Flow

When users select import lines, Transaction Management uses a flow to provide options for downloading a CSV template and uploading a CSV file for processing. Review these requirements and limits to customize the import flow effectively.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Custom Template Configuration

To use a static resource for a custom CSV template, modify the ComponentUploadCsvForProcessing component within the Import Quote Line Items page element.

- Set the Use Static Resource for CSV File Template attribute to True.
- Enter the name of the static resource in the Downloadable CSV Template Name attribute.
- Clone and modify the flow to change the CSV template or other processing behaviors.

## Import Limits and Variables

The flow manages specific data limits and requires certain input variables to function with Transaction Management.

- Use the rowsImportLimit variable to set the maximum number of rows for a single import.
- Users import up to 1000 quote line items together, even if the rowsImportLimit variable value exceeds 1000.
- Users perform multiple imports until they reach the quote line item limit per quote.
- The flow includes the quoteId and dataProcessingEngineDefinitionId input variables.
- Transaction Management automatically passes values for these variables to the flow when a user clicks Import Quote Line Items.

After creating a custom flow, go to the **Flow for Importing Quote Line Items** field and select your new flow.

#### See Also

- [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)
- [Transaction Management Limits](https://help.salesforce.com/s/articleView?id=ind.qocal_limits.htm&language=en_US)