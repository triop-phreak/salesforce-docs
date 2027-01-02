---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfbe4b2571f8907325a8cacf88c83fbae07669c8c7c69b24cf49481ab6501893
title: ConnectApi.Activation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-activation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-activation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b82b5e254384047e944025f8763e7c844713092d4c89b3ea1b753225be37ad01
products:
  - Salesforce Platform
---

# ConnectApi.Activation

Represents an activation output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`activationDefinitionId`|String|ID of the activation definition.|60.0|
|`activationPlatformCustomerFileSourceEnum`|[`ConnectApi.​ActivationPlatformCustomerFileSourceEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiactivationplatformcustomerfilesource)|Customer file source of the activation platform.<ul><li>`First_And_Third_Party`</li><li>`First_Party`</li><li>`Third_Party`</li></ul>|60.0|
|`activationRecordSchema`|String|JSON schema representing the activation JSON payload in the activationRecord field of the AudienceDMO.|62.0|
|`activationTarget`|[`ConnectApi.​ActivationTargetRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-activation-target.md)|Activation target details.|60.0|
|`activationTargetId`|String|Activation target ID for the activation.|60.0|
|`activationTargetName`|String|Activation target name for the activation.|60.0|
|`activationTargetObjectPath`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​QueryPathConfigList`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-query-path-config-list.md)>|Object path for the activation target.|60.0|
|`activationTargetSubject`|[`ConnectApi.​ActivationTargetSubject`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-activation-target-subject.md)|Activation target subject for the activation.|60.0|
|`attributesConfig`|[`ConnectApi.​ActivationAttributeConfig`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-activation-attributes-config.md)|Attributes for the activation.|60.0|
|`contactPointsConfig`|[`ConnectApi.​ContactPointsConfig`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-contact-points-config.md)|Contact points for the activation.|60.0|
|`curatedEntityApiName`|String|API name of the entity curated by the activation.|60.0|
|`curatedEntityId`|String|ID of the entity curated by the activation.|60.0|
|`curatedEntityName`|String|Name of the entity curated by the activation.|60.0|
|`dataSourcesConfig`|[`ConnectApi.​ActivationDataSources`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-activation-data-sources.md)|Data sources for the activation.|60.0|
|`dataSpaceName`|String|Data space name for the activation.|60.0|
|`dataspaceId`|String|Data space ID for the activation.|60.0|
|`description`|String|Description of the activation.|60.0|
|`developerName`|String|Developer name for the activation.|60.0|
|`directDmoFiltersConfig`|[`ConnectApi.​DmoFilterConfig`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-dmo-filters-config.md)|Direct DMO filters for the activation.|60.0|
|`enabled`|Boolean|Indicates if the activation is enabled `(true)` or not `(false)`.|60.0|
|`historyAudienceDmoApiName`|String|API name for the history audience DMO.|60.0|
|`historyAudienceDmoLabel`|String|Name of the history audience DMO.|60.0|
|`lastPublishDate`|Datetime|Last publish timestamp of the activation. Use the format `yyyy-mm-dd`.|60.0|
|`lastPublishStatus`|[`ConnectApi.​DataExportRunStatusEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapidataexportrunstatus)|Last publish status of the activation.<ul><li>`Error`</li><li>`Partner_Error`</li><li>`Partner_Processing`</li><li>`Publishing`</li><li>`Queued`</li><li>`Segment_Error`</li><li>`Skipped`</li><li>`Success`</li></ul>|60.0|
|`lastPublishStatusErrorMsg`|String|Error message encountered during last publish.|60.0|
|`latestAudienceDmoApiName`|String|API name for the latest audience DMO.|62.0|
|`latestAudienceDmoLabel`|String|Name for the latest audience DMO.|62.0|
|`latestAudienceDmoLastRunTimestamp`|Datetime|Timestamp of the last run for the latest audience DMO. Use the format `yyyy-mm-dd`.|62.0|
|`membershipName`|String|Membership name of the activation.|60.0|
|`refreshType`|[`ConnectApi.​DataExportRefreshModeEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiactivationstatus)|Refresh type of the activation.<ul><li>`Full_Refresh`</li><li>`Incremental`</li></ul>|60.0|
|`relatedDmoFiltersConfig`|[`ConnectApi.​DmoFilterConfig`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-dmo-filters-config.md)|DMO filters on related attributes for the activation.|60.0|
|`segmentApiName`|String|API name for the activation segment.|60.0|
|`segmentDefinitionId`|String|Definition ID for the activation segment.|60.0|
|`segmentId`|String|ID for the activation segment.|60.0|
|`shouldExcludeDeletes`|Boolean|Indicates whether to exclude records removed since the last refresh `(true)` or not `(false)`.|60.0|
|`shouldExcludeUpdates`|Boolean|Indicates whether to exclude records modified since the last refresh `(true)` or not `(false)`.|60.0|
|`staticDataConfig`|[`ConnectApi.​StaticDataConfig`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-static-data-config.md)|Static data of the activation.|60.0|
|`status`|[`ConnectApi.​ActivationStatusEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiactivationstatus)|Status of the activation.<ul><li>`Active`</li><li>`Processing`</li><li>`Error`</li><li>`Inactive`</li></ul>|60.0|

**See Also**  


-   [createActivation(input)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpactivation-static-methods.md#createactivationinput)
-   [getActivation(activationId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpactivation-static-methods.md#getactivationactivationid)
-   [updateActivation(activationId, input)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpactivation-static-methods.md#updateactivationactivationid-input)

