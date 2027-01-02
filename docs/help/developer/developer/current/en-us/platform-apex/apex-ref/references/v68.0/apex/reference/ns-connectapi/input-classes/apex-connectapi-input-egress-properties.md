---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ed3019ab0ef4f7d4cd877261ba82d0f43f003dd2843ee67fc21c1df6b5b12fc
title: ConnectApi.EgressPropertiesInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-egress-properties.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-egress-properties.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4392bd4c5ae30b6d76bfd45d4de0756c842efd0bd565c97c21b72fd16b07ef0
products:
  - Salesforce Platform
---

# ConnectApi.EgressPropertiesInput

Represents the input details for egress properties of the activation target.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`childFolder`|String|Path of the child folder. The child folder is created in the parent directory for copying activation files.|Optional|60.0|
|`customFilename`|String|Custom name of the output file. Either `customFilename` or `predeterminedFilename` must be present.|Optional|60.0|
|`fileNameType`|[` EgressFileNameTypeEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiegressfilenametypeenum)|Type of egress file name. <ul><li>`Custom`</li><li>`Predetermined`</li></ul>|Required|60.0|
|`filenameDateSuffixFormat`|String|Date suffix format for the output file name. Use the format `yyyy-MM-dd-HH-mm-ss` or `yyyy-MM-dd-HH-mm-ss-SSS`.|Required|60.0|
|`isSubfolderCreationEnabled`|Boolean|Indicates whether subfolder creation is enabled (`true`) or not (`false`). If `true`, a custom subfolder is created. The default is `false`.|Optional|60.0|
|`outputCompressionFormat`|[` CompressionFormatEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicompressionformatenum)|Compression format for the output file. <ul><li>`Bzip2`</li><li>`Gzip`</li><li>`None`-No compression</li></ul>|Required|60.0|
|`outputDelimiter`|[` FileDelimiterEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifiledelimiterenum)|Field delimiter for the output file. <ul><li>`BrokenPipe`</li><li>`Caret`</li><li>`Colon`</li><li>`Comma`</li><li>`Hash`</li><li>`Pipe`</li><li>`Semicolon`</li><li>`Slash`</li><li>`Tab`</li><li>`Tilde`</li><li>`Underscore`</li></ul>|Required|60.0|
|`outputFormat`|String|Output format for the activation target.|Required|60.0|
|`outputMaxFileSizeMegaBytes`|Long|Maximum size of the output file in megabytes from `1` through `500`.|Required|60.0|
|`outputMaxRecordsPerFile`|Long|Maximum number of records in the output file from `1` through `100000`.|Required|60.0|
|`predeterminedFilename`|[` PreDeterminedFileNameEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapipredeterminedfilenameenum)|Predetermined name of the output file. Either `customFilename` or `predeterminedFilename` must be present. <ul><li>`Activation`</li><li>`Segment`</li><li>`SegmentActivation`</li></ul>|Optional|60.0|

