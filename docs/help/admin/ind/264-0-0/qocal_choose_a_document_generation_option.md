---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf1ecc0ffb76f57a59e6c8f12e9208a0c611c5db98255e532db7f698e8118c6c
title: Choose a Document Generation Option
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_choose_a_document_generation_option.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_choose_a_document_generation_option.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2afbcad6c677ee598bd7034414fd25bc0fd0e9b0766ccf9392809d7a8bfe6b7c
description: Use these guidelines to choose an option for generating quote documents.
products:
  - Revenue Cloud
release: "264"
---
# Choose a Document Generation Option

Use these guidelines to choose an option for generating quote documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Quote PDF Generation

Use the **Create PDF** action for standard quote documents. Legacy quote PDF generation serves most existing customers and Sales Cloud customers who don't use Revenue Cloud. It uses database records as its data source.

See [Create a Quote PDF by Selecting a Template.](https://help.salesforce.com/s/articleView?language=en_US&id=sales.quotes_create_pdf_selected_template.htm&type=5)

## Document Builder

Use Document Builder for quick, built-in quote documents and a modern, drag-and-drop experience. Preview, generate, and email quote PDFs, or capture signatures on the web and in the Salesforce mobile app. Document Builder supports nonnested grouping and uses Sales Transaction Line Editor (STLE) data.

See [Document Builder for Quotes](https://docs.google.com/document/d/1_ypG55Iz4rlqYX44Sa4CGaRTNPuHBN6lG-uYnQMhENs/edit?tab=t.i3osstv01kwn).

## Contract Lifecycle Management (CLM) Document Generation 2.0 and OmniStudio

To handle document generation for large-scale quotes, CLM Document Generation is the right option for you. It supports Microsoft Word integration, redlining, and change tracking. This option honors stored decimal currency values and supports groups with up to 15,000 lines. From a quote, select **Generate Document**, choose a template, and generate the PDF. Salesforce links the generated PDF to the quote. Nested groups up to 5 levels are supported.

See [Set up CLM Document Generation for quotes](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_document_generation_overview_379872.htm&type=5&language=en_US).

## Access to Document Generation Options

Revenue Cloud customers have access to [quote PDF generation](https://help.salesforce.com/s/articleView?language=en_US&id=sales.quotes_create_pdf_selected_template.htm) and Document Builder. Sales Cloud customers who don't use Revenue Cloud have access only to legacy quote PDF generation.