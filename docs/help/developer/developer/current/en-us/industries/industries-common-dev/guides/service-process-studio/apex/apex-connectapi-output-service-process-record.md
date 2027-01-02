---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ee4f51499f16cd0dee985533da83b8529952e0b8397dc095223621a55d9ce5f
title: ConnectApi.ServiceProcessRecordRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/service-process-studio/apex/apex-connectapi-output-service-process-record.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-service-process-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c8a8f33a70e92678aec8c15f065264ec9cd855e8089d8c69543ef1552f824e1
products:
  - Industry Solutions
---

# ConnectApi.ServiceProcessRecordRepresentation

Service process record output.

| Property Name               | Type                                                                                                                                         | Description                                                                                                                                                                                                                                                                                                                                         | Available Version |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `attributes`                | [ConnectApi.ServiceCatalog​ItemAttributes](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-service-catalog-item-attribute.md)                                         | Attributes defined by Service Catalog Item Attribute records, which are part of the related Service Catalog Item Definition. For the property details, see _ServiceCatalogItemAttribute_ in [SvcCatalogItemDef](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_svccatalogitemdef.htm). | 57.0              |
| `caseId`                    | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | Case ID.                                                                                                                                                                                                                                                                                                                                            | 57.0              |
| `caseNumber`                | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | Case number.                                                                                                                                                                                                                                                                                                                                        | 57.0              |
| `svcCatalogItem​DefApiName` | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | API Name of the related Service Catalog Item Definition.                                                                                                                                                                                                                                                                                            | 57.0              |
| `svcCatalog​RequestId`      | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | ID of the related Service Catalog Request. See [SvcCatalogRequest](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_svccatalogrequest.htm).                                                                                                                                              | 57.0              |
