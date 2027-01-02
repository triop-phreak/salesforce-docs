---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a80bbde9a76dc2ebde5ac799bbafdacb635f4f8b5d2415f0c21e993b7f6b4dd
title: CaseTeamTemplateRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-caseteamtemplaterecord.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-caseteamtemplaterecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bdecc3d6232d1d17ba9e00596032dac322779ed17cfe5aa3d59e4e0d2667006
products:
  - Salesforce Platform
---

# CaseTeamTemplateRecord

The CaseTeamTemplateRecord object is a linking object between the Case and CaseTeamTemplate objects. To assign a predefined case team to a case (customer inquiry), create a CaseTeamTemplateRecord record and point the ParentId to the case and the TeamTemplateId to the predefined case team.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CaseTeamTemplateRecord](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_caseteamtemplaterecord.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Predefined Team Record Id|id| |18| | |
|`ParentId`|Case ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TeamTemplateId`|Team Template ID|reference| |18| | |

