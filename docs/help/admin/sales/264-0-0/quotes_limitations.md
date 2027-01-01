---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1818741a47b396f2e759c83fa298f1298b64a71cf11d08e12c0a5a1278e44fd1
title: Quote Template and PDF Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/quotes_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.quotes_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adf9240108531f0fc4da36197542885de6def4fb13c182eed136c5b2f8d91e7e
description: Limitations for quote templates and PDFs.
products:
  - Sales Cloud
release: "264"
---
# Quote Template and PDF Limitations

Limitations for quote templates and PDFs.

## Quote Template Limitations

Sometimes , a field may not appear on the quote templates palette or on a PDF created from a template.

- Text fields can't be used on quote templates if the default value for the field exceeds 255 characters.
- If a user is unable to view or update a field because of field-level security settings, that field won't appear on PDFs created from a template, even if the template includes that field. Read-only fields will appear on PDFs.
- A field that appears on a quote page layout but does not have a value for a given quote will appear on the quote templates palette, but won't appear on PDFs created from that quote.
- Quote line item fields that don't contain data won't appear as columns in a list when a PDF is created, even if the template includes that field. For example, if no quote line items offer a discount, the Discount column won't appear, even if the list includes the Discount field.
- If a related list is not included on a quote page layout, it won't appear on the template palette or any PDFs for quotes that use that page layout.

## Quote PDF Limitations

- Text fields displayed in a related list in a quote PDF are truncated to fewer than 256 characters . This limitation occurs on rich text area fields, other types of text fields, standard fields, and custom fields.
- Quote PDFs do not support right-to-left languages. The text aligns to the left side of the page instead of the right.
- Quote PDFs do not show formatting from RTA fields.