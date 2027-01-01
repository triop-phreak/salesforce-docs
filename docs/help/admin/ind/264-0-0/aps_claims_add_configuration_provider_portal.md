---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36577802c3336af053d2e73ed04efa610607559334f3f10a947eeac28a1b04f3
title: Add the Document Schema to the Provider Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_claims_add_configuration_provider_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_claims_add_configuration_provider_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a2c1a541cbcb0d328880420cf3fe7c51a17838613f9e2a4cc20bf24d23b5a7b
description: Add the Unstructured Document Processing configuration to the Provider Portal so invoice data maps correctly to payment requests.
products:
  - Public Sector
release: "264"
---
# Add the Document Schema to the Provider Portal

Add the Unstructured Document Processing configuration to the Provider Portal so invoice data maps correctly to payment requests.

Before you begin, complete the steps in [Claims Submission Setup Prerequisites](https://help.salesforce.com/s/articleView?id=ind.aps_claims_submission_prerequisites.htm&release=264.0.0&type=5 "Enable settings, turn on related features, and assign permissions before you configure claim submissions in Public Sector.")

The document schema selected on the Create Claims Manager component determines how invoice data maps for the claim submission experience.

1. From Setup, enter **Digital Experiences** in the Quick Find box and select **All Sites**.
    
    Only activated configurations are available in Experience Builder.
2. For your site, select **Builder**.
3. From the page menu in the Experience Builder toolbar, select the **Create Claims** page.
4. Select the **Create Claims Manager** component.
5. From the **Invoice Data Extractor Config** list, select your document schema name.
6. Select **Publish.**

#### See Also

- [Configure Invoice Extraction for Claim Submission](https://help.salesforce.com/s/articleView?id=ind.aps_claims_invoice_extraction_overview.htm&release=264.0.0&type=5 "Use Unstructured Document Processing to extract supported invoice information and populate claims in the Service Provider Portal.")
- [Configure a Document Schema for Invoices](https://help.salesforce.com/s/articleView?id=ind.aps_claims_create_document_ai.htm&release=264.0.0&type=5 "Configure Unstructured Document Processing in Data Cloud by importing and publishing a JSON schema that extracts invoice details and payment request line items.")
- [View and Assign Permission Set Groups in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_view_and_assign_permission_set_groups.htm&release=264.0.0&type=5 "Use permission set groups to assign users the permission sets they require based on their persona or job function.")