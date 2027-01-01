---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 386ec1b87bff29ede25a30774a6a370df4a55c13a7c8dbe3d7e6abe498940960
title: Claim Submission Objects and Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_claims_claim_submission_objects_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_claims_claim_submission_objects_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e1f3e3f46cd93a2e40c01f9329d0e6f1e69349332327c81089b00e0bf12bceb
description: Review the Objects and Fields used in the Service Provider Portal.
products:
  - Public Sector
release: "264"
---
# Claim Submission Objects and Fields

Review the Objects and Fields used in the Service Provider Portal.

| Object | Fields |
| --- | --- |
| Authorized Product Delivery | Claim Item, Status, Provider, Constituent |
| Claim | Status, Account, Payment Instrument, Initiation Date, Claim Type, Estimated Amount, Claim Reason, Actual Amount, Approved Amount, Loss Date, Summary |
| Claim Item | Provider, Start Date, Quantity, Product, End Date, Unit of Measure |
| Document Checklist | Extracted Data |
| Healthcare Provider | Account |
| Payment Instrument | Account, Account Holder, Last 4, Status, Is Default |
| Payment Line Request | Service Amount, Unit Price, Start Date/Time, End Date/Time, Requested Amount, Adjustment Amount, Quantity |
| Payment Request | Claim ID, Received Date, Start Date/Time, End Date/Time, Reference Number, Submitted Date, Due Date |

#### See Also

- [Configure Invoice Extraction for Claim Submission](https://help.salesforce.com/s/articleView?id=ind.aps_claims_invoice_extraction_overview.htm&release=264.0.0&type=5 "Use Unstructured Document Processing to extract supported invoice information and populate claims in the Service Provider Portal.")
- [Configure a Document Schema for Invoices](https://help.salesforce.com/s/articleView?id=ind.aps_claims_create_document_ai.htm&release=264.0.0&type=5 "Configure Unstructured Document Processing in Data Cloud by importing and publishing a JSON schema that extracts invoice details and payment request line items.")
- [Invoice Extracted Fields Mapping](https://help.salesforce.com/s/articleView?id=ind.aps_claims_invoice_extracted_fields.htm&release=264.0.0&type=5 "Learn which invoice data is extracted into fields with Unstructured Document Processing from the Provider Portal, including invoice dates, reference numbers, line-item amounts, quantities, prices, adjustments, required formats, and custom mapping.")