---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4afb388073c29846cfcac2c87b09b682c0001498afa5a83fc17ae8e2a10646f8
title: ConnectApi.ActivationDefinitionInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-activation-definition.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-activation-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4bd4f20bc9825ed3492d6a1b5bcf04a3756a11112b5eaf665cc322907218007
products:
  - Salesforce Platform
---

# ConnectApi.ActivationDefinitionInput

Represents the activation definition input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`activationTargetName`|String|Name of the activation target. Either `activationTargetName` or `dataExportDefinitionId` must be present.| |60.0|
|`activationTargetSubjectConfig`|[`ActivationTargetSubjectConfigInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-activation-target-subject-config.md)|Subject configuration for the activation target.| |60.0|
|`attributeLimitingExpressionConfig`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.AttributeLimitingExpressionInput`>](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-attribute-limiting-expression.md)|Limiting expression configuration for the activation.| |63.0|
|`attributesConfig`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\< [`ConnectApi.ActivationAdditionalAttributesConfigInput`>](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-activation-additional-attributes-config.md)|Additional attributes for the activation.| |60.0|
|`contactPointsConfig`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ActivationContactPointInput`>](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-activation-contact-point.md)|Contact points configuration for the activation target.| |60.0|
|`curatedEntity`|[`CuratedEntityInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-curated-entity.md)|Curated entity details for the activation.| |60.0|
|`customerFileSource`|[`ActivationPlatformCustomerFileSourceEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiactivationplatformcustomerfilesource)|Customer file source of the activation platform.<ul><li>`First_And_Third_Party`</li><li>`First_Party`</li><li>`Third_Party`</li></ul>| |60.0|
|`dataExportDefinitionId`|String|Activation target ID for the activation. Either `activationTargetName` or `dataExportDefinitionId` must be present.| |60.0|
|`dataSourcesConfig`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\< [`ConnectApi.DataSourceNameConfigInput`>](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-data-source-name-config.md)|Data source configuration for the activation.| |60.0|
|`dataSpaceName`|String|Data space name for the activation.| |60.0|
|`description`|String|Description of the activation.| |60.0|
|`directDmoFiltersConfig`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\< [`ConnectApi.DMOFilterInput`>](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-d-m-o-filter.md)|Direct DMO filters for the activation.| |60.0|
|`limitValue`|Integer|Audience limit value for the activation.| |63.0|
|`marketSegmentId`|String|Segment ID of the segment the activation needs to be created against. Either `marketSegmentID` or `segmentApiName` must be present.| |60.0|
|`name`|String|Name of the activation.| |60.0|
|`refreshType`|String|Indicates the refresh type for the activation, either `Full` or `Incremental` .| |60.0|
|`relatedDmoFiltersConfig`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\< [`ConnectApi.DMOFilterInput`>](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-d-m-o-filter.md)|DMO filters on related attributes for the activation.| |60.0|
|`segmentApiName`|String|Developer name of the segment the activation needs to be created against. Either `marketSegmentID` or `segmentApiName` must be present.| |60.0|
|`shouldExcludeDeletes`|Boolean|Indicates whether to exclude records removed since the last refresh (`true`) or not (`false`) .| |60.0|
|`shouldExcludeUpdates`|Boolean|Indicates whether to exclude records modified since the last refresh (`true`) or not (`false`) .| |60.0|
|`staticDataConfig`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\< [`ConnectApi.StaticDataInput`>](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-static-data.md)|Configuration of static data, which adds metadata or campaign details in the ouput. For example, `campaignId` or `campaignName`.| |60.0|

**See Also**  


-   [createActivation(input)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpactivation-static-methods.md#createactivationinput)
-   [updateActivation(activationId, input)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpactivation-static-methods.md#updateactivationactivationid-input)

