---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23c51742d83406d5567c87f41aa9b4b6e79d718612b5f843d7eef7a73a31e03c
title: Claims Submission
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_claims_submission_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_claims_submission_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e54d975c8994a04d281884e69618e59689fa125928fefc6d7f623feb72d8ba0
description: Customize the claim fields that providers see, and use Unstructured Document Processing to extract information from uploaded invoices. Configure the Service Provider Portal so that providers can create claims for delivered services.
products:
  - Public Sector
release: "264"
---
# Claims Submission

Customize the claim fields that providers see, and use Unstructured Document Processing to extract information from uploaded invoices. Configure the Service Provider Portal so that providers can create claims for delivered services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## How Claim Submission Works

Claim submission enables authenticated providers to create claims for eligible services delivered to constituents. Providers select the services they delivered and enter claim and payment information. When applicable, they upload invoices. They then review their claims and submit them to the agency.

Salesforce admins can customize the fields shown during claim creation. Providers see only fields included in the configured field set that they have permission to access.

Agencies can also configure Unstructured Document Processing to extract supported claim and line-item information from uploaded invoices. Invoice extraction is optional. If you don't configure Unstructured Document Processing, providers enter the required information manually. See [Configure Invoice Extraction for Claim Submission](https://help.salesforce.com/s/articleView?id=ind.aps_claims_invoice_extraction_overview.htm&type=5&language=en_US), which uses Unstructred Document Processing.

- **[Claims Submission Setup](https://help.salesforce.com/s/articleView?id=ind.aps_claims_setup_overview.htm&release=264.0.0&type=5)**  
    Before providers can submit claims in the Provider Portal, admins can complete the required setup steps. Enable the prerequisites, customize which claim fields providers see and in what order, and optionally configure automatic invoice data extraction.
- **[Submit Claims in the Service Provider Portal](https://help.salesforce.com/s/articleView?id=ind.aps_claims_submit_claims_overview.htm&release=264.0.0&type=5)**  
    Create and submit claims for authorized services delivered to constituents. In the Service Provider Portal, select delivered services, provide claim and payment information, upload invoices, review your claims, and save unfinished work as a draft.
- **[Configure Invoice Extraction for Claim Submission](https://help.salesforce.com/s/articleView?id=ind.aps_claims_invoice_extraction_overview.htm&release=264.0.0&type=5)**  
    Use Unstructured Document Processing to extract supported invoice information and populate claims in the Service Provider Portal.
- **[Track Authorized Service Delivery](https://help.salesforce.com/s/articleView?id=ind.aps_track_service_delivery.htm&release=264.0.0&type=5)**  
    Track service deliveries against their authorizations, and find the ones still waiting to be claimed in the Service Provider Portal.

#### See Also

- [Claims Submission Setup Prerequisites](https://help.salesforce.com/s/articleView?id=ind.aps_claims_submission_prerequisites.htm&release=264.0.0&type=5 "Enable settings, turn on related features, and assign permissions before you configure claim submissions in Public Sector.")
- [Permission Set Licenses and Permission Sets](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_and_perm_sets.htm&type=5&language=en_US)