---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1487df5137e2180cf3614756d5adac0315274646070514757265d14b488dadb8
title: Custom Metadata Types in Sync Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cg-api-custom-metadata-type-usage.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-api-custom-metadata-type-usage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68a3929cf990c86d4e74325859fccd23329fe04446feeca5d4820aa665f2b553
products:
  - Consumer Goods
---

# Custom Metadata Types in Sync Management

Use custom metadata types and fields that help deliver additional features for Consumer Goods Cloud.

Fields and custom metadata types in the package have the `__c` and `__mdt` suffix respectively. For example, `Client_App_Id__c` is a custom field on Sync Ignored Fields. `Sync_Ignored_fields__mdt` is a custom metadata type.

Not all fields are listed for some custom metadata types. To verify the complete list of fields for a custom metadata type, use a describe call from the API, inspect the WSDL, or request the xml files from the developer.

-   **[Sync Ignored Fields Custom Metadata type](https://developer.salesforce.com/docs/industries/retail-api/guide/meta-sync-ignored-fields__mdt.md)**  


    Represents the specific fields of Salesforce objects omitted during the synchronization process.


