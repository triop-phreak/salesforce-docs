---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8156581d05a0a58c6e42a55eca9331a1bfdc45af5f5d46934fba0d009025633
title: Service Catalog Item Group
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/service-process-studio/connect-responses-service-process-catalog-item-group.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-service-process-catalog-item-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3d03d44cf13a2d1070e519b2391f74d792eb783e29cfe8f13fe099986e7d1a0
products:
  - Industry Solutions
---

# Service Catalog Item Group

Service process layout data group output.

| Property Name | Type                        | Description                                                     | Filter Group and Version | Available Version |
| ------------- | --------------------------- | --------------------------------------------------------------- | ------------------------ | ----------------- |
| `apiName`     | String                      | API Name of the group.                                          | Small, 58.0              | 58.0              |
| `attributes`  | List\<Map\<String, Object>> | Field name-value pairs that store base and extended attributes. | Big, 58.0                | 58.0              |
| `groupId`     | String                      | ID of the group.                                                | Small, 58.0              | 58.0              |
| `groupName`   | String                      | Name of the group.                                              | Small, 58.0              | 58.0              |
| `sortOrder`   | Integer                     | Group display order.                                            | Small, 58.0              | 58.0              |
