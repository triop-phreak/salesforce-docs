---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49ef58aee49450f1f3e3751d1c52d0deeadce7b5c745519a02f1d69f2fcc4ffa
title: FileEventStore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fileeventstore.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fileeventstore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3b784bbe51def5871b47e24dfbb5dc5b3fa53f4388a8313c81e1a419caa2185
products:
  - Salesforce Platform
---

# FileEventStore

Tracks when a user downloads, previews, or uploads a file. FileEventStore is a big object that stores the event data of FileEvent. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FileEventStore in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CanDownloadPdf`|Can Download PDF|boolean| | | | |
|`ContentSize`|Content Size|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DocumentId`|Content Document ID|reference| |18| | |
|`EvaluationTime`|Evaluation Time|double| | |18|0|
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event Identifier|string| |80| | |
|`FileAction`|File Action|string| |20| | |
|`FileName`|File Name|string| |10000| | |
|`FileSource`|File Source|string| |10000| | |
|`FileType`|File Type|string| |10000| | |
|`Id`|File Event Store ID|id| |18| | |
|`IsLatestVersion`|Is Latest Version|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LoginKey`|Login Key|string| |24| | |
|`PolicyId`|Transaction Security Policy ID|reference| |18| | |
|`PolicyOutcome`|Policy Outcome|picklist| |255| | |
|`ProcessDuration`|Process Duration|double| | |18|0|
|`ProfileId`|Profile ID|reference| |18| | |
|`RelatedEventIdentifier`|Related Event Identifier|string| |80| | |
|`RoleId`|Role ID|reference| |18| | |
|`SessionKey`|Session Key|string| |24| | |
|`SessionLevel`|Session Level|picklist| |255| | |
|`SourceIp`|Source IP|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |
|`Username`|Username|string| |255| | |
|`VersionId`|Content Version ID|reference| |18| | |
|`VersionNumber`|Version Number|string| |10000| | |

