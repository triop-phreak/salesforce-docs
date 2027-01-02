---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 140a244b7d65183f27d02741d6764bdabea93ffe73d2d3e9b4d7aa14af6a704c
title: Appointment Management Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-appointment-management.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-appointment-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36e369edca4251f41e7712e2cf87c3da0995f7e68b55f84bec8273eb93c29ae4
products:
  - Health
---

# Appointment Management Output

Output representation for appointment management.

## JSON example


```json
{
                            "id": "08pxx0000004KhxxAE",
                            "isSuccess": true,
                            "status": "scheduled",
                            "error": {}
                            }
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|Array|List of errors returned. This field is populated if `isSuccess` is `false`.|Small, 65.0|65.0|
|`id`|String|ID of the appointment.|Small, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the appointment is created successfully (`true`) or not (`false`).|Small, 65.0|65.0|
|`status`|String|Status of the appointment such as `scheduled`, `rejected`.|Small, 65.0|65.0|

