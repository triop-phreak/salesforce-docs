---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78be21ad4f5b89675df6c6229c228ee1e5e53998d2298a49269998cfd7c69cbf
title: Quote Line Item Imports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_quote_line_item_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_quote_line_item_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b99a64e7bcdb69b8d28109c7c8307ed5ce1a3a6dfbdc1e67625bbac77bb2f23d
description: Importing quote line items from a CSV file accelerates the quoting process by eliminating manual data entry for large volumes of products. Revenue Cloud uses Transaction Management components to process these imports, ensuring data consistency across multiple product types and currency models.
products:
  - Revenue Cloud
release: "264"
---
# Quote Line Item Imports

Importing quote line items from a CSV file accelerates the quoting process by eliminating manual data entry for large volumes of products. Revenue Cloud uses Transaction Management components to process these imports, ensuring data consistency across multiple product types and currency models.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

The import process relies on specific templates and automated flows to handle data.

- The CSV template provides standardized headers for common fields, such as ProductCode, ProductName, and ProductSellingModelName.
- The import flow manages the user experience and facilitates CSV template downloads and file uploads for processing.
- Data Processing Engine definition templates provide the necessary backend support for both multicurrency and single-currency organizations.

The import functionality supports standard quote line items and accommodates custom requirements. Salesforce admins extend the default behavior to include custom fields, ensuring the import meets unique business needs.

- **[Set Up Quote Line Items Import](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_quote_line_item_import.htm&release=264.0.0&type=5)**  
    Turn on the Import Quote Line Items setting and create a Data Processing Engine definition to perform bulk quote creation from CSV files.
- **[Quote Line Item Import Extension](https://help.salesforce.com/s/articleView?id=ind.qocal_qli_import_extend_functionality.htm&release=264.0.0&type=5)**  
    The default import setup supports data entry for standard, commonly used fields. Customize the import process to meet unique business requirements by adding custom fields, modifying the import flow, or changing the processing logic.
- **[Import Quote Line Items from a CSV File](https://help.salesforce.com/s/articleView?id=ind.qocal_qli_import_user_import_lines_csv.htm&release=264.0.0&type=5)**  
    Create quotes faster by importing quote line items from CSV files. After the import completes, configure the products and view the prices.
- **[Document Generation for Quotes](https://help.salesforce.com/s/articleView?id=ind.qocal_document_generation_for_quotes.htm&release=264.0.0&type=5)**  
    Create formatted quote documents that meet your business and customer requirements. Revenue Cloud supports three document generation options: legacy quote PDF generation, Document Builder, and CLM Document Generation. Choose an option based on the document experience, scale, and features that your business requires.