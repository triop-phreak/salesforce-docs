---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28e11c296336aee0299b8ee97042fd339f9bf8410dea098e06101f9e39fd0747
title: Configure Invoice Extraction for Claim Submission
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_claims_invoice_extraction_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_claims_invoice_extraction_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d40600bee24fb148d521bd249c10275b9f9df9fc3a579f9ace8d66f5c5b637a9
description: Use Unstructured Document Processing to extract supported invoice information and populate claims in the Service Provider Portal.
products:
  - Public Sector
release: "264"
---
# Configure Invoice Extraction for Claim Submission

Use Unstructured Document Processing to extract supported invoice information and populate claims in the Service Provider Portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## How Invoice Extraction Works

In Experience Builder, configure the Service Provider Portal to extract invoice information with Unstructured Document Processing. Experience Builder uses predefined JSON properties to map the extracted information to payment request fields.

When providers upload invoices, the extracted information appears in the corresponding claim fields. Providers review the information, correct or complete it as needed, and then submit the claim. If you don’t configure invoice extraction, providers enter the claim and invoice information manually.

- **[Configure a Document Schema for Invoices](https://help.salesforce.com/s/articleView?id=ind.aps_claims_create_document_ai.htm&release=264.0.0&type=5)**  
    Configure Unstructured Document Processing in Data Cloud by importing and publishing a JSON schema that extracts invoice details and payment request line items.
- **[Invoice Extracted Fields Mapping](https://help.salesforce.com/s/articleView?id=ind.aps_claims_invoice_extracted_fields.htm&release=264.0.0&type=5)**  
    Learn which invoice data is extracted into fields with Unstructured Document Processing from the Provider Portal, including invoice dates, reference numbers, line-item amounts, quantities, prices, adjustments, required formats, and custom mapping.
- **[Map Extracted Invoice Data to Standard and Custom Fields](https://help.salesforce.com/s/articleView?id=ind.psc_claims_map_extracted_invoice_data.htm&release=264.0.0&type=5)**  
    Map invoice data that Unstructured Document Processing extracts to a standard or custom field on the `PaymentRequest` or `PaymentRequestLine` object.
- **[Add the Document Schema to the Provider Portal](https://help.salesforce.com/s/articleView?id=ind.aps_claims_add_configuration_provider_portal.htm&release=264.0.0&type=5)**  
    Add the Unstructured Document Processing configuration to the Provider Portal so invoice data maps correctly to payment requests.
- **[Claim Submission Objects and Fields](https://help.salesforce.com/s/articleView?id=ind.aps_claims_claim_submission_objects_fields.htm&release=264.0.0&type=5)**  
    Review the Objects and Fields used in the Service Provider Portal.

#### See Also

- [Configure a Document Schema for Invoices](https://help.salesforce.com/s/articleView?id=ind.aps_claims_create_document_ai.htm&release=264.0.0&type=5 "Configure Unstructured Document Processing in Data Cloud by importing and publishing a JSON schema that extracts invoice details and payment request line items.")
- [Add the Document Schema to the Provider Portal](https://help.salesforce.com/s/articleView?id=ind.aps_claims_add_configuration_provider_portal.htm&release=264.0.0&type=5 "Add the Unstructured Document Processing configuration to the Provider Portal so invoice data maps correctly to payment requests.")
- [Invoice Extracted Fields Mapping](https://help.salesforce.com/s/articleView?id=ind.aps_claims_invoice_extracted_fields.htm&release=264.0.0&type=5 "Learn which invoice data is extracted into fields with Unstructured Document Processing from the Provider Portal, including invoice dates, reference numbers, line-item amounts, quantities, prices, adjustments, required formats, and custom mapping.")
- [Create an Experience Cloud Site from the Service Provider Portal Template in Public Sector Solutions](https://help.salesforce.com/s/articleView?id=ind.psc_provider_site_create.htm&release=264.0.0&type=5 "Use a template to create an Experience Cloud site that includes pages for providers to process referral requests, track service delivery, and manage their information.")
- [Set Up Data 360 for Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_data_cloud_for_public_sector_solutions.htm&release=264.0.0&type=5 "Before you ingest Public Sector data into Data 360, you must set up and configure Data 360.")
- [Set Up Unstructured Document Processing for Resumes](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_enable_unstructured_document_processing.htm&release=264.0.0&type=5 "Before applicants can upload resumes, enable Unstructured Document Processing and assign the permissions needed to upload documents and extract data.")
- [View and Assign Permission Set Groups in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_view_and_assign_permission_set_groups.htm&release=264.0.0&type=5 "Use permission set groups to assign users the permission sets they require based on their persona or job function.")
- [Permission Set Licenses and Permission Sets](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_and_perm_sets.htm&type=5&language=en_US)