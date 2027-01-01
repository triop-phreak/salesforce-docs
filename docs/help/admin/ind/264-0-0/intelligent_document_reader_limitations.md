---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70dbdac5cd330e422a4dccd11be6e71932387a42c24d8ea8e629002752245c1b
title: Intelligent Document Reader Limitations and Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/intelligent_document_reader_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce81a63a99a7546fa571934988a9009e3a4f1f6289ac4c8fa8d59eeb1a224393
description: Learn about the display, access, and functional limitations of Intelligent Document Reader.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Intelligent Document Reader Limitations and Considerations

Learn about the display, access, and functional limitations of Intelligent Document Reader.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Manufacturing Cloud, Media Cloud, Net Zero Cloud, Nonprofit Cloud, Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Intelligent Document Reader, which requires the Intelligent Document Reader add-on.">View product and edition availability.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Intelligent Document Reader is available with the Intelligent Document Reader add-on license.</td></tr></tbody></table>

## Display Limitations

File Rendition and Asynchronous Processing: Uploaded files are transformed into images by using File Rendition services before data extraction by Amazon Textract. This asynchronous process can cause delays in data extraction.

File Size and Pages Limit: Intelligent Document Reader supports files up to 5 MB and documents with up to 20 pages for processing.

## Access Limitation

Limited Access to Optical Character Recognition (OCR) Results: Users can access OCR document scan results only after they share the corresponding content document record.

## Functional Limitation

UI time out: Intelligent Document Reader has a 50-second timeout for UI operations during extraction processes.