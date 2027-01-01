---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 592bf1bfe9e76fe26d57185d4cafc7b401bd4080252a74b087f8a7d7f8ae8b34
title: Speed Up Quoting with Product Location and MACD Request PDF Uploads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comms_speed_up_quoting_by_pdf_uploads.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_speed_up_quoting_by_pdf_uploads.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e40956a67bb7f28d69b977afb27aa6a65324a8a08050681774ebd745e86ad71
description: Upload Product Location PDFs or move, add, change, and disconnect (MACD) request PDFs to an existing quote in Enterprise Sales Management. Intelligent Document Processing (IDP) extracts row data and matches it to premises, service accounts, and the product catalog. Users then generate Quote Members and Quote Line Items (QLIs) from the matched records.
products:
  - Cross Cloud
release: "264"
---
# Speed Up Quoting with Product Location and MACD Request PDF Uploads

Upload Product Location PDFs or move, add, change, and disconnect (MACD) request PDFs to an existing quote in Enterprise Sales Management. Intelligent Document Processing (IDP) extracts row data and matches it to premises, service accounts, and the product catalog. Users then generate Quote Members and Quote Line Items (QLIs) from the matched records.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Enterprise Sales Management.

**Who:** To upload request PDFs and generate quote records, you need the Intelligent Document Processing add-on license.

**How:** An admin configures the Product Location and MACD document types in custom metadata, including field mapping, validation, value normalization, and match rules. Turn on Einstein Prompt Builder so Intelligent Document Processing can match products and normalize values. Your users upload a request PDF to an existing quote and generate Quote Members and Quote Line Items from the matched rows.