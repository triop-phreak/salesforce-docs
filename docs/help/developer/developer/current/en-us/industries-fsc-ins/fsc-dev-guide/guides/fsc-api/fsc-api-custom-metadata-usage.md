---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6687f5cac28fede13d023a0e5b8bcfba9893e3a546a22c799223cc53d86d798e
title: Financial Services Cloud Custom Metadata Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/fsc-api-custom-metadata-usage.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-api-custom-metadata-usage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93e23c599dd618716940a436535c78e067ffbfd0ab9d536deff5e5e00a0ac94f
products:
  - Financial Services
---

# Financial Services Cloud Custom Metadata Types

Use custom metadata types and fields that help deliver additional features for Financial Services Cloud.

Fields and custom metadata types in the package have the `FinServ` namespace prefix. For example, `FinServ__AccountRecordType__c` is a custom field on Individual Record Type Mapper. `Finserv__IndividualRecordTypeMapper__mdt` is a custom metadata type.

Not all fields are listed for some custom metadata types. To verify the complete list of fields for a custom metadata type, use a describe call from the API, inspect the WSDL, or use a schema viewer.

-   **[IndividualRecordTypeMapper](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-api-mdt-individual-record-type-mapper.md)**  


    Maps a new custom Individual record type to the standard Individual record type from Financial Services Cloud.

-   **[GroupRecordTypeMapper](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-api-mdt-group-record-type-mapper.md)**  


    Maps a new custom Group record type to the standard Group record type from Financial Services Cloud.

-   **[ReferralRecordTypeMapper](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-api-mdt-referral-record-type-mapper.md)**  


    Maps a new custom record type on the Lead object, used to represent a new type of referral, to the standard Referral record type from Financial Services Cloud.


