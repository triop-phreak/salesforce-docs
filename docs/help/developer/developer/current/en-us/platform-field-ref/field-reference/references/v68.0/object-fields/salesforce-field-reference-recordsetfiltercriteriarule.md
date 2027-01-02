---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dc043f4c25b6bf8665f6e9796217ad8fba9ad7532ffa8e31d6ac07b303c0e02
title: RecordsetFilterCriteriaRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-recordsetfiltercriteriarule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-recordsetfiltercriteriarule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d396614c4083567c3ef0c70a0fc3881227a24d13568ad2edb55575d4959c2c8
products:
  - Salesforce Platform
---

# RecordsetFilterCriteriaRule

Represents a rule using fields from the designated source object to create filters on the filtered, or target, object. RecordsetFilterCriteriaRule is associated with the RecordsetFilterCriteria object. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [RecordsetFilterCriteriaRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_recordsetfiltercriteriarule.htm) in the *Field Service Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CriteriaField`|Criteria Field|picklist| |255| | |
|`FirstOccurrence`|First Occurrence|string| |255| | |
|`Frequency`|Frequency|string| |255| | |
|`Id`|Recordset Filter Criteria Rule ID|id| |18| | |
|`Index`|Index|int|9| | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastOccurrence`|Last Occurrence|string| |255| | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`NextOccurrenceField`|Next Occurrence Field|picklist| |255| | |
|`Operator`|Operator|picklist| |255| | |
|`RecordsetFilterCriteriaId`|Recordset Filter Criteria ID|reference| |18| | |
|`RecordsetFilterCriteriaRuleNumber`|Recordset Filter Criteria Rule Number|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Recordset Filter Criteria Type|picklist| |255| | |
|`UsageRateField`|Usage Rate Field|picklist| |255| | |
|`UsageRateUnit`|Usage Rate Unit|picklist| |255| | |
|`Value`|Value|textarea| |256| | |

