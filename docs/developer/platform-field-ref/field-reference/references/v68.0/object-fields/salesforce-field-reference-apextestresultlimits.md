---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30fbd8e280a37cdb303d28b944b8fd289eec5bd75e2126ce6c682dba483d9a30
title: ApexTestResultLimits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-apextestresultlimits.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-apextestresultlimits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92bd959caf81675877637b353c353511c481df195c69464685da210bd75656d6
products:
  - Salesforce Platform
---

# ApexTestResultLimits

Captures the Apex test limits used for a particular test method execution. An instance of this object is associated with each ApexTestResult record. This object is available in API version 37.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ApexTestResultLimits](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apextestresultlimits.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApexTestResultId`|Application Test Result ID|reference| |18| | |
|`AsyncCalls`|Total number of async calls|int|9| | | |
|`Callouts`|Total number of callouts|int|9| | | |
|`Cpu`|Maximum CPU time on the Salesforce servers|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Dml`|Total number of DML statements issued|int|9| | | |
|`DmlRows`|Total number of records processed as a result of DML statements|int|9| | | |
|`Email`|Total number of sendEmail methods allowed|int|9| | | |
|`Id`|Apex Test Result Limits ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LimitContext`|Limit Context|string| |255| | |
|`LimitExceptions`|Limit Exceptions|string| |255| | |
|`MobilePush`|Maximum number of push notification method calls allowed per Apex transaction|int|9| | | |
|`QueryRows`|Total number of records retrieved by SOQL queries|int|9| | | |
|`Soql`|Total number of SOQL queries issued|int|9| | | |
|`Sosl`|Total number of SOSL queries issued|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

