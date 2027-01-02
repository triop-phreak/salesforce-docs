---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 458e33c371654fc8d5c83c72ec49d9ba2c586cdecf71e1e00f1d17aceecad851
title: AbnExperimentCohort
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-abnexperimentcohort.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-abnexperimentcohort.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e748c056d230d028d58c09b7751b4f7ead1a3035d6293e89bfa725bf8ae405a8
products:
  - Salesforce Platform
---

# AbnExperimentCohort

Represents the specified audience that's participating in an A/B/n experiment. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AbnExperimentCohort](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_abnexperimentcohort.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AbnExperimentId`|Experiment ID|reference| |18| | |
|`AllocationWeight`|Allocation Weight|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DataSpaceId`|Data Space ID|reference| |18| | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Experiment Cohort API Name|string| |80| | |
|`Id`|Experiment Cohort ID|id| |18| | |
|`IsControl`|Is Control|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsFallThrough`|Is Fall Through|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|ABn Experiment Cohort Name|string| |255| | |
|`PersonalizerId`|Recommender ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

