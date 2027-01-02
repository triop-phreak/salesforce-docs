---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00df31f34fe1150fc996846d2ff6fe7f140a17bcda2b5e6f8d67df48e4e0c143
title: ConnectApi.EgressPropertiesRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-egress-properties.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-egress-properties.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56a39eef9e25a9e7bbd541ef384c7b61c219f5f914b2b66509678779bdfa43d2
products:
  - Salesforce Platform
---

# ConnectApi.EgressPropertiesRepresentation

Represents the details for egress properties of the activation target.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`childFolder`|String|Path of the child folder.|60.0|
|`customFilename`|String|Custom name of the output file. Either `customFilename` or `predeterminedFilename` must be present.|60.0|
|`fileNameType`|[` EgressFileNameTypeEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiegressfilenametypeenum)|Type of egress file name. <ul><li>`Custom`</li><li>`Predetermined`</li></ul>|60.0|
|`filenameDateSuffixFormat`|String|Date suffix format for the output file name.|60.0|
|`isSubfolderCreationEnabled`|Boolean|Indicates whether subfolder creation is enabled (`true`) or not (`false`).|60.0|
|`outputCompressionFormat`|[` CompressionFormatEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicompressionformatenum)|Compression format for the output file. <ul><li>`Bzip2`</li><li>`Gzip`</li><li>`None`-No compression</li></ul>|60.0|
|`outputDelimiter`|[` FileDelimiterEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifiledelimiterenum)|Field delimiter for the output file. <ul><li>`BrokenPipe`</li><li>`Caret`</li><li>`Colon`</li><li>`Comma`</li><li>`Hash`</li><li>`Pipe`</li><li>`Semicolon`</li><li>`Slash`</li><li>`Tab`</li><li>`Tilde`</li><li>`Underscore`</li></ul>|60.0|
|`outputFormat`|String|Output format of the activation target.|60.0|
|`outputMaxFileSizeMegaBytes`|Long|Maximum size of the output file in megabytes.|60.0|
|`outputMaxRecordsPerFile`|Long|Maximum number of records in the output file.|60.0|
|`predeterminedFilename`|[` PreDeterminedFileNameEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapipredeterminedfilenameenum)|Predetermined name of the output file. Either `customFilename` or `predeterminedFilename` must be present. <ul><li>`Activation`</li><li>`Segment`</li><li>`SegmentActivation`</li></ul>|60.0|

