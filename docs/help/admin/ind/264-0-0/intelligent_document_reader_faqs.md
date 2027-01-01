---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5ee95550e119f58595be9616a67e5396e6d83acdd978cb89ca3a1437858e930
title: Intelligent Document Reader FAQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/intelligent_document_reader_faqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_faqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 867c08367323b70a0106029138076e84d488ae82d7b2289bb1c38a734cdfe065
description: Get answers to frequently asked questions about Intelligent Document Reader.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Intelligent Document Reader FAQ

Get answers to frequently asked questions about Intelligent Document Reader.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Manufacturing Cloud, Media Cloud, Net Zero Cloud, Nonprofit Cloud, Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Intelligent Document Reader, which requires the Intelligent Document Reader add-on.">View product and edition availability.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Intelligent Document Reader is available with the Intelligent Document Reader add-on license.</td></tr></tbody></table>

## What Is Bring Your Own Amazon Account?

Bring Your Own Amazon Account lets certain Salesforce industry clouds extend their functionality by integrating with an AWS account. Costs for any AWS services are based on the pricing agreements between your organization and AWS.

## I don’t have an AWS account. How do I get started?

Create an AWS account.

- For information about creating an AWS account if you have AWS Organizations, see [Creating a member account in an organization with AWS Organizations](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts_create.html).
- For information about creating an AWS account if you don’t have AWS Organizations, see [How do I create and activate a new AWS account?](https://aws.amazon.com/premiumsupport/knowledge-center/create-and-activate-aws-account/)

## I have a AWS account. Can I use it for Salesforce features that require an AWS account?

Bring Your Own Amazon Account requires a new, dedicated AWS account to function properly.

## What actions are required if some fields aren’t extracted from AWS?

If you get issues where certain fields aren’t extracted from AWS:

- To identify if the issue is from AWS or Salesforce, check the OCR Document Scan Results entity.
- Based on the findings, file a ticket with the relevant support team (AWS or Salesforce) for further assistance.

## Which types of tables does Intelligent Document Reader support?

Intelligent Document Reader supports various types of tables for data extraction. While most standard table formats are supported, some complex table types aren’t fully compatible. Intelligent Document Reader supports:

- Simple tables with clearly defined rows and columns. For example, a table that lists product details with columns for Product Name, Price, and Quantity.
- Tables with nested rows or columns, where the hierarchy is well defined. For example, a financial statement table with nested subtotals for different categories.
- Tables with merged cells that maintain a consistent structure. For example, a sales report table where cells for subtotal and total are merged across multiple columns but maintain the same row structure.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_reader-264-0-0-production-enus/bf152ac5-1a84-4bcf-b081-e4f3fd7d07e7/images/icon_note.png)

Note Intelligent Document Reader extracts data row by row from tables. Each row in the table corresponds to a single record within a Salesforce entity. Each column header in the table must directly align with specific fields in the corresponding Salesforce object. For example, if a table has columns labeled Product Name, Price, and Quantity, these headers must map to fields named similarly within Salesforce.

For more information, see [Extract Tables for Intelligent Document Reader](https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_extract_tables.htm&release=264.0.0&type=5 "Enable Amazon Textract Tables to extract tabular information from the documents.").