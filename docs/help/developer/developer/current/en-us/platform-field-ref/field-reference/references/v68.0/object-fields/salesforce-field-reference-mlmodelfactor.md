---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35c06c60c1b296450d26cb8d4a011c91dc5c3950cf312af53955e44f268994f1
title: MLModelFactor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-mlmodelfactor.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-mlmodelfactor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c31ed8b29543ea8b66394ef96ee9e9aa79f318dcefa30fdb958636a3dfe76dff
products:
  - Salesforce Platform
---

# MLModelFactor

Represents a field value that has a positive or negative effect on the model’s score. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MLModelFactor](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_mlmodelfactor.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Correlation`|Correlation|double| | |18|0|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FactorType`|Factor Category|picklist| |255| | |
|`Id`|ML Model Factor ID|id| |18| | |
|`Importance`|Importance|double| | |18|0|
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ModelId`|ML Model ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Factor Type|picklist| |255| | |
|`Weight`|Weight|double| | |18|0|

