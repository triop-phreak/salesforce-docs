---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04994d8af29b0e5b2065bdd629156a84e31a1554717ad29ccd578c14dc81894d
title: ConnectApi.AudienceCriterionValueInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-audience-criterion-value.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-audience-criterion-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f28713cb5ba05e8de1a8bdff7054018cd2b35e7f875fcd92fd17ba7aeae3a99b
products:
  - Salesforce Platform
---

# ConnectApi.AudienceCriterionValueInput

Audience criterion value.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`audienceId`|String|ID of an audience.|Required if creating or updating an audience with the `Audience` criterion type.|53.0|
|`city`|String|City of a user.|Optional if creating or updating an audience with the `GeoLocation` criterion type|48.0|
|`country`|String|Country of a user.|Required if creating or updating an audience with the `GeoLocation` criterion type|48.0|
|`domainId`|String|Domain ID of a user.|Required if creating or updating an audience with the `Domain` criterion type|48.0|
|`entityField`|String|Field of an object.|Required if creating or updating an audience with the `FieldBased` criterion type|48.0|
|`entityType`|String|Type of object.|Required if creating or updating an audience with the `FieldBased` criterion type|48.0|
|`fieldValue`|String|Value of a field.|Required if creating or updating an audience with the `FieldBased` criterion type|48.0|
|`isEnabled`|Boolean|Specifies whether the permission is enabled (`true`) or not (`false`) for a user.|Required if creating or updating an audience with the `Permission` criterion type|48.0|
|`permission`|String|Valid API name of a standard user or custom permission.|Required if creating or updating an audience with the `Permission` criterion type|48.0|
|`profileId`|String|Profile ID of a user.|Required if creating or updating an audience with the `Profile` criterion type|48.0|
|`subdivision`|String|Subdivision of a user.|Required if creating or updating an audience with the `GeoLocation` criterion type and using the `city` property|48.0|

**See Also**  


-   [ConnectApi.AudienceCriterionInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-audience-criterion.md)

