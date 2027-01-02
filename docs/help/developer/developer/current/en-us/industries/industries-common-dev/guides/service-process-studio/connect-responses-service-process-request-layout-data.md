---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18525e5ea30c22a8b3be09b0d7d356022883828f7b268c3bbd5c68fbd1b7b28d
title: Service Process Request Layout Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/service-process-studio/connect-responses-service-process-request-layout-data.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-service-process-request-layout-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d3c9a67329d1f78bbcec68492d36cd9995b2fa00812afa4a79ed2365467fba7
products:
  - Industry Solutions
---

# Service Process Request Layout Data

Service process layout data output.

| Property Name | Type                                                                                    | Description                                                                                                                                                                                                | Filter Group and Version | Available Version |
| ------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `data`        | Map\<String, Object>                                                                    | Data from the related Service Catalog Request. See [SvcCatalogRequest](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_svccatalogrequest.htm). | Big, 58.0                | 58.0              |
| `groups`      | [Service Catalog Item Group](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-service-process-catalog-item-group.md)[] | Data from related Service Catalog Item Groups.                                                                                                                                                             | Big, 58.0                | 58.0              |
