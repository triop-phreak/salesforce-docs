---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 417ea1e8e86049d74c7e83ce464c18c27426d9f58b605bb1db34c3cbbbf09248
title: ApexLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-apexlog.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-apexlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd8b48e2195d37d7cc22dda61678f185cb75c65d1fff2eaf74140f4b409894db
products:
  - Salesforce Platform
---

# ApexLog

Represents a debug log containing information about a transaction, including information about Apex, Visualforce, and workflow and validation rules. This object is available in API version 19.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ApexLog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apexlog.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Application`|Application|string| |64| | |
|`DurationMilliseconds`|Duration (ms)|int|9| | | |
|`Id`|Log ID|id| |18| | |
|`LastModifiedDate`|Date|datetime| | | | |
|`Location`|Location|picklist| |40| | |
|`LogLength`|Log Size (bytes)|int|9| | | |
|`LogUserId`|Log User ID|reference| |18| | |
|`Operation`|Operation|string| |128| | |
|`Request`|Request Type|string| |16| | |
|`RequestIdentifier`|Request ID|string| |84| | |
|`StartTime`|Start Time|datetime| | | | |
|`Status`|Status|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

