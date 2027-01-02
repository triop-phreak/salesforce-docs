---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e141f75d507f3cfcfba830238c38cc95393d6c763335329ad0188967ae5c892c
title: ActionCadenceStepVariant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actioncadencestepvariant.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actioncadencestepvariant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f5f6fff247703c85c36dfb3d313109e2bf639a2e1d08e9c6020ea00f8a76784
products:
  - Salesforce Platform
---

# ActionCadenceStepVariant

Represents an email template or call script variant associated with an action cadence step. Email and call steps can have up to 3 variants associated so sales teams can compare the engagement results. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActionCadenceStepVariant](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actioncadencestepvariant.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionCadenceStepId`|Cadence Step ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Cadence Step Variant ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SplitPercentage`|Split Percentage|percent| | |3|0|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TemplateId`|Template ID|reference| |18| | |
|`Type`|Type|picklist| |255| | |

