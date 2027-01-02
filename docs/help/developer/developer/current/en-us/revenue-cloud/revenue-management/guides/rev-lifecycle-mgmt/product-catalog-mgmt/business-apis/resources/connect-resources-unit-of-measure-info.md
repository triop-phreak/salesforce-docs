---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c16455d332c527affbec8b87ed8c69a7e2be1ad89f5e78e4f2424453502fc462
title: Unit of Measure Info (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/resources/connect-resources-unit-of-measure-info.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-unit-of-measure-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 845e20b5c2dfa9f7e6b14d905fc0b1debcaf46f9aa3739a79a8442a2cb67e146
products:
  - Revenue Cloud
---

# Unit of Measure Info (GET)

Get details about the unit of measure for a specific set of records.

**Resource**


```nolang
/connect/pcm/unit-of-measure/info
```

**Resource Example**


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/pcm/unit-of-measure/info
```

**Available Version:** 63.0

**HTTP Methods:** GET

**Query Parameters for GET**

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`correlationId`|String|Unique token to track and associate related events or transactions across different components of the application. If unspecified, a Universally Unique Identifier (UUID) is generated.|Optional|63.0|
|`ids`|String|IDs of the unit of measure records.|Optional|63.0|

**Response Body for GET:** [Bulk Unit Of Measure Info](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-bulk-unit-of-measure-info-output.md)

