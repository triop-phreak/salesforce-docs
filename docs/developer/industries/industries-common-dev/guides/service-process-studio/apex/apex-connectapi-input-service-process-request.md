---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d002cd559b293d09f59358ebbb5f887ee6528a0e8cad60768eab09417d8a9876
title: ConnectApi.ServiceProcessRequestInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/service-process-studio/apex/apex-connectapi-input-service-process-request.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-service-process-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9aeec50298463584ef0c24a86716c7278eb8dd8113b334ca183c8b87201ffbb
products:
  - Industry Solutions
---

# ConnectApi.ServiceProcessRequestInputRepresentation

Input for creating or updating a service process.

| Property                    | Type                                                                                                                                                                                                                                                                                                                                                    | Description                                                                                                                                                                                                          | Required or Optional | Available Version |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `attributes`                | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_map.htm#apex_methods_system_map)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string), [ConnectApi.GenericObject](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-generic-object.md)> | Field name-value pairs, object names and field name-value pairs, or both. These fields and objects store base and extended attributes.                                                                               | Required             | 57.0              |
| `caseInfo`                  | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_map.htm#apex_methods_system_map)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string), [ConnectApi.GenericObject](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-generic-object.md)> | Field name-value pairs for the Case object.                                                                                                                                                                          | Optional             | 57.0              |
| `documentInfo`              | [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[ConnectApi.​documentInfo​Attributes](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-service-process-doc-info.md)>                                                                                                                       | List of documents.                                                                                                                                                                                                   | Optional             | 57.0              |
| `svcCatalogItem​DefApiName` | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                                                                                                                                            | API Name of the related Service Catalog Item Definition. See [SvcCatalogItemDef](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_svccatalogitemdef.htm). | Required             | 57.0              |
