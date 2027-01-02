---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b076177fb364dc8bd642bb213a3b0b1e831927814ac0989c5fec2928aafb663
title: FileEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fileevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fileevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf529411428841a93b23b1a8d05bd017ab7152b07e8d9d2a367204ccd674c82c
products:
  - Salesforce Platform
---

# FileEvent

Tracks when a user downloads a document. This information includes events performed on files. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FileEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CanDownloadPdf`|Can Download PDF|boolean| | | | |
|`ContentSize`|Content Size|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DocumentId`|Document ID|string| |18| | |
|`EvaluationTime`|Evaluation Time|double| | |18|0|
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event Identifier|string| |80| | |
|`EventUuid`|Event UUID|string| |36| | |
|`FileAction`|File Action|string| |20| | |
|`FileName`|File Name|string| |10000| | |
|`FileSource`|File Source|string| |10000| | |
|`FileType`|File Type|string| |10000| | |
|`IsLatestVersion`|Is Latest Version|boolean| | | | |
|`LoginKey`|Login Key|string| |24| | |
|`PolicyId`|Transaction Security Policy ID|reference| |18| | |
|`PolicyOutcome`|Policy Outcome|picklist| |255| | |
|`ProcessDuration`|Process Duration|double| | |18|0|
|`ProfileId`|Profile ID|reference| |18| | |
|`RelatedEventIdentifier`|Related Event Identifier|string| |80| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RoleId`|Role ID|reference| |18| | |
|`SessionKey`|Session Key|string| |24| | |
|`SessionLevel`|Session Level|picklist| |255| | |
|`SourceIp`|Source IP|string| |255| | |
|`UserId`|User ID|reference| |18| | |
|`Username`|Username|string| |255| | |
|`VersionId`|Version ID|string| |18| | |
|`VersionNumber`|Version Number|string| |10000| | |

