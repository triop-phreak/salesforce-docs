---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b95924b7a50e6fbd3392f8a4febec7b94c58136acf73e478aa18b3341fcccd53
title: Considerations for Bulk Extraction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_bulk_extra_ref_info.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_ref_info.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7fd190ae6271d60d82496cfafc9cb5d83f34d4c7fcdb9ba12ed63fd618d62a1
description: Understand the limits, permissions, and supported configurations for bulk extraction.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Considerations for Bulk Extraction

Understand the limits, permissions, and supported configurations for bulk extraction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Bulk Extraction Limits

If a document exceeds these limits, the system skips the document and continues processing the remaining files.

 
| Item | Limit |
| --- | --- |
| Maximum file size | 20 MB |
| Maximum pages per document | 100 |
| Supported file types | PDF |
| Maximum fields per template | 50 |

## Supported External Repositories

- Amazon S3
- Google Cloud Storage
- SharePoint
- Google Drive
- Azure Blob Storage