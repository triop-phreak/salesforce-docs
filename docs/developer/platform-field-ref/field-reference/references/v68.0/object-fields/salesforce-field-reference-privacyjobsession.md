---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a6d6784fe4b73191163b08bfea8d000ea5dce74517b6741e6dad90841eb3e0d
title: PrivacyJobSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-privacyjobsession.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-privacyjobsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2adbbc1a7ff423a1e423fb3b083cfc3e45730542a9fe68c9ce46907acc21de9d
products:
  - Salesforce Platform
---

# PrivacyJobSession

Represents the status of past, ongoing, and scheduled policy jobs in Privacy Center. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PrivacyJobSession](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_privacyjobsession.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreationDate`|Creation Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CurrentObject`|Current Object|string| |128| | |
|`EndTime`|End Time|datetime| | | | |
|`FailureLog`|Failure Log|textarea| |131072| | |
|`Id`|Privacy Job Session ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPreview`|Preview|boolean| | | | |
|`JobManagementType`|Job Management Type|picklist| |255| | |
|`JobPolicyName`|Job Policy Name|string| |255| | |
|`JobStartType`|Job Start Type|picklist| |255| | |
|`JobStatus`|Job Status|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OptionsAcknowledged`|Acknowledged|boolean| | | | |
|`OptionsErrorBypassOccurred`|ErrorBypassOccurred|boolean| | | | |
|`OptionsPreview`|Preview|boolean| | | | |
|`OptionsProcessingFailed`|ProcessingFailed|boolean| | | | |
|`OptionsTopLevelErrorBypass`|TopLevelErrorBypass|boolean| | | | |
|`OptionsTraversalComplete`|TraversalComplete|boolean| | | | |
|`OptionsTraversalFailed`|TraversalFailed|boolean| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PermissionSet`|Permission Set|string| |255| | |
|`PolicyDescription`|Policy Description|string| |255| | |
|`PolicyName`|Policy Name|string| |255| | |
|`PolicyType`|Policy Type|picklist| |255| | |
|`PrivacyPolicyDefinitionId`|Privacy Policy Definition ID|reference| |18| | |
|`PrivacyRtbfRequestId`|Privacy RTBF Request ID|reference| |18| | |
|`ScheduledTime`|Scheduled Time|datetime| | | | |
|`SerializedPolicy`|Serialized Policy|textarea| |131072| | |
|`StartTime`|Start Time|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PrivacyJobSessionShare

Sharing for PrivacyJobSession.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

