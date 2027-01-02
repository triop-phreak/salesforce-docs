---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bb85d6ffc5a77d28d9deafbf1aaeb3a971f701c17b475ada25c749dabbd364d
title: LoginAsEventStream
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loginaseventstream.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loginaseventstream.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee0402fef167948a0df7420cf7364603843fe88dfed882ef025c03c076901ea7
products:
  - Salesforce Platform
---

# LoginAsEventStream

LoginAsEvent tracks when an admin logs in as another user in your org. In Real-Time Event Monitoring, it captures events for org admins and Experience Cloud site only. This object is available in API version 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoginAsEventStream in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Application`|Application|string| |255| | |
|`Browser`|Browser|string| |64| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DelegatedOrganizationId`|Delegated Organization ID|string| |18| | |
|`DelegatedUsername`|Delegated Username|string| |128| | |
|`EvaluationTime`|Evaluation Time|double| | |18|0|
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event Identifier|string| |80| | |
|`EventUuid`|Event UUID|string| |36| | |
|`LoginAccessChangeExpDate`|Login Access Change Expiration Date|datetime| | | | |
|`LoginAccessChangeGranteeName`|Login Access Change Grantee Name|string| |255| | |
|`LoginAccessChangeGranteeType`|Login Access Change Grantee Type|string| |255| | |
|`LoginAsCategory`|LoginAs Category|picklist| |255| | |
|`LoginHistoryId`|Login History ID|reference| |18| | |
|`LoginKey`|Login Key|string| |24| | |
|`LoginType`|Login Type|picklist| |255| | |
|`Platform`|Platform|string| |255| | |
|`PolicyId`|Transaction Security Policy ID|reference| |18| | |
|`PolicyOutcome`|Policy Outcome|picklist| |255| | |
|`ProfileId`|Profile ID|reference| |18| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RoleId`|Role ID|reference| |18| | |
|`SessionKey`|Session Key|string| |24| | |
|`SessionLevel`|Session Level|picklist| |255| | |
|`SourceIp`|Source IP|string| |255| | |
|`TargetUrl`|Target URL|string| |1000| | |
|`UserId`|User ID|reference| |18| | |
|`UserType`|User Type|picklist| |255| | |
|`Username`|Username|string| |255| | |

