---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff75f6258b48162e562ed0e538f513cb74c4c3fb67010854b3b4e5a3aa74a500
title: Service Process Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/service-process-studio/connect-responses-service-process-record.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-service-process-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 536b51f62a6a8170c4e698223a9c19cdd96c684f1e99f102785d6b17de39bbb5
products:
  - Industry Solutions
---

# Service Process Record

Service process record output.

| Property Name               | Type                                                                                   | Description                                                                                                                                                                                                                                                                              | Filter Group and Version | Available Version |
| --------------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `attributes`                | [Service Catalog Item Attributes](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-service-catalog-item-attribute.md) | Attributes defined by Service Catalog Item Attribute records, which are part of the related Service Catalog Item Definition. See [SvcCatalogItemDef](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_svccatalogitemdef.htm). | Big, 57.0                | 57.0              |
| `caseId`                    | String                                                                                 | Case ID.                                                                                                                                                                                                                                                                                 | Big, 57.0                | 57.0              |
| `caseNumber`                | String                                                                                 | Case number.                                                                                                                                                                                                                                                                             | Big, 57.0                | 57.0              |
| `svcCatalogItem​DefApiName` | String                                                                                 | API Name of the related Service Catalog Item Definition.                                                                                                                                                                                                                                 | Big, 57.0                | 57.0              |
| `svcCatalog​RequestId`      | String                                                                                 | ID of the related Service Catalog Request. See [SvcCatalogRequest](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_svccatalogrequest.htm).                                                                                   | Big, 57.0                | 57.0              |
