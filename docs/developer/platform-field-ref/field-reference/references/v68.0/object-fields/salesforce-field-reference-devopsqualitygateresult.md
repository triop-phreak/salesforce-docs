---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ad18d236fdf5bb99ecec82cee039d768b2dc54ed55c23dd010ac53c1f204655
title: DevopsQualityGateResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-devopsqualitygateresult.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-devopsqualitygateresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12eed66ee99b7805ae2a9d9fa12f096423d1e62a81a4af7d1411fb447ff2216f
products:
  - Salesforce Platform
---

# DevopsQualityGateResult

Stores the outcome of a quality gate evaluation performed during a test suite execution. It records the overall status of the quality gate and associates the result with both the quality gate definition and the corresponding test suite execution. This object enables tracking, reporting, and auditing of quality gate compliance before a deployment progresses through the DevOps pipeline. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DevopsQualityGateResult](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_devopsqualitygateresult.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DevopsQualityGateId`|DevopsQualityGate ID|reference| |18| | |
|`DevopsTestSuiteExecutionId`|DevopsTestSuiteExecution ID|reference| |18| | |
|`Id`|Quality Gate Result ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

