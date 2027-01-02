---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30c1230c634b8ac9a34080027f8892e81bb6f9ff7b4f1ea671f8b32d408af059
title: ConnectApi.RecordAlert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/industries/output-classes/apex-connectapi-output-record-alert.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-record-alert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 666ad809d0caab99184979b1c3515d9795be194ec186fd7babe464f149a88ec8
products:
  - Financial Services
---

# ConnectApi.RecordAlert

Representation of the details of a record alert.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`actions`|[`ConnectApi.RecordAlert​ActionInfoCollection`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-record-alert-action-info-collection.md)|Represents the details of an action taken on a record alert.|54.0|
|`active`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)|Indicates whether a record alert is active (`true`) or not (`false`).|54.0|
|`description`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|The description of a record alert.|54.0|
|`effectiveDate`|[Datetime](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_datetime.htm#apex_methods_system_datetime)|The start date and time from when an active record alert is in effect.|54.0|
|`id`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|The record alert ID.|54.0|
|`parentId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|The parent ID of a record alert.|54.0|
|`recordAlertCategoryName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|The category name of a record alert.|54.0|
|`severity`|`ConnectApi.​RecordAlertSeverityType`|Indicates the degree of impact of a record alert.<br/>Possible values are:<br/><ul><li>`Error`</li><li>`Info`</li><li>`Warning`</li></ul>|54.0|
|`source`|`ConnectApi.​RecordAlertSourceTypeEnum`|Identifies the source system that generated the record alert.<br/>Possible values are:<br/><ul><li>`Apex`</li><li>`Internal`</li></ul>|54.0|
|`sourceSystemId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|The ID of the source system that this record alert was sourced from.|54.0|
|`subject`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|The subject line of a record alert.|54.0|
|`validUntilDate`|[Datetime](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_datetime.htm#apex_methods_system_datetime)|The date and time from when a record alert is no longer valid.|54.0|
|`whatId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|The Salesforce object record ID on which a record alert is created.|54.0|

