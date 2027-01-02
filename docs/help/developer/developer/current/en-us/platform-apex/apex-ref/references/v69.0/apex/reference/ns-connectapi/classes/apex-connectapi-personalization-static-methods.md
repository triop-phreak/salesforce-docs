---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31ce83369f8ccaf6890b7bd32c381be849b76e4cffdadfb39c171c9c8644d6b4
title: Personalization Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-personalization-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-personalization-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81a268e585cc4c1c931a391859d8faf4c0976a1ce26975a03fed58ccf868f529
products:
  - Salesforce Platform
---

# Personalization Class

Get assigned personalization audiences that match the user context. Create, get, update, and delete an audience. Get personalization targets that match the user context, based on the assigned audiences that include the user. Create and update targets. Get and delete a target.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

**note:** Personalization varies what the user can see in the browser but doesn’t secure data in any way. To prevent users accessing sensitive data, use standard Salesforce security features, such as sharing rules and permission sets.

## Personalization Methods

These methods are for `Personalization`. All methods are static.

- **[createAudience(communityId, audience)](#createaudiencecommunityid-audience)**


    Create an audience.

- **[createTargets(communityId, target)](#createtargetscommunityid-target)**


    Create targets.

- **[deleteAudience(communityId, audienceId)](#deleteaudiencecommunityid-audienceid)**


    Delete an audience.

- **[deleteTarget(communityId, targetId)](#deletetargetcommunityid-targetid)**


    Delete a target.

- **[getAudience(communityId, audienceId, includeAudienceCriteria)](#getaudiencecommunityid-audienceid-includeaudiencecriteria)**


    Get an audience.

- **[getAudienceBatch(communityId, audienceIds)](#getaudiencebatchcommunityid-audienceids)**


    Get audience information for a comma-separated list of audience IDs.

- **[getAudiences(communityId, ipAddress, domain, userId, publishStatus, includeAudienceCriteria, targetTypes, recordId)](#getaudiencescommunityid-ipaddress-domain-userid-publishstatus-includeaudiencecriteria-targettypes-recordid)**


    Get a list of assigned audiences that match the user context and record information.

- **[getAudiences(communityId, ipAddress, domain, userId, publishStatus, includeAudienceCriteria, targetTypes)](#getaudiencescommunityid-ipaddress-domain-userid-publishstatus-includeaudiencecriteria-targettypes)**


    Get a list of assigned audiences that match the user context.

- **[getTarget(communityId, targetId)](#gettargetcommunityid-targetid)**


    Get a target.

- **[getTargetBatch(communityId, targetIds)](#gettargetbatchcommunityid-targetids)**


    Get target information for a comma-separated list of target IDs.

- **[getTargets(communityId, ipAddress, domain, userId, publishStatus, recordId, targetTypes, includeAudience, includeAllMatchingTargetsWithinGroup, groupNames)](#gettargetscommunityid-ipaddress-domain-userid-publishstatus-recordid-targettypes-includeaudience-includeallmatchingtargetswithingroup-groupnames)**


    Get a list of targets that match the user context, based on the assigned audiences that include the user.

- **[updateAudience(communityId, audienceId, audience)](#updateaudiencecommunityid-audienceid-audience)**


    Update an audience.

- **[updateTargets(communityId, target)](#updatetargetscommunityid-target)**


    Update targets.

### `createAudience(communityId, audience)`

Create an audience.

#### API Version

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Audience createAudience(String communityId, ConnectApi.AudienceInput audience)`


#### Parameters

- _communityId_

  - : Type: String

    ID of the Experience Cloud site.

- _audience_

  - : Type: [`ConnectApi.AudienceInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-audience.md)

    A `ConnectApi.AudienceInput` object that defines the audience.

#### Return Value

Type: [`ConnectApi.Audience`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-audience.md)

### `createTargets(communityId, target)`

Create targets.

#### API Version

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TargetCollection createTargets(String communityId, ConnectApi.TargetCollectionInput target)`


#### Parameters

- _communityId_

  - : Type: String

    ID of the Experience Cloud site.

- _target_

  - : Type: [`ConnectApi.TargetCollectionInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-target-collection.md)

    A `ConnectApi.TargetCollectionInput` object that defines the targets.

#### Return Value

Type: [`ConnectApi.TargetCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-target-collection.md)

### `deleteAudience(communityId, audienceId)`

Delete an audience.

#### API Version

48.0

#### Requires Chatter

No

#### Signature

`public static Void deleteAudience(String communityId, String audienceId)`


#### Parameters

- _communityId_

  - : Type: String

    ID of the Experience Cloud site.

- _audienceId_

  - : Type: String

    ID of the audience.

#### Return Value

Type: Void

### `deleteTarget(communityId, targetId)`

Delete a target.

#### API Version

48.0

#### Requires Chatter

No

#### Signature

`public static Void deleteTarget(String communityId, String targetId)`


#### Parameters

- _communityId_

  - : Type: String

    ID of the Experience Cloud site.

- _targetId_

  - : Type: String

    ID of the target.

#### Return Value

Type: Void

### `getAudience(communityId, audienceId, includeAudienceCriteria)`

Get an audience.

#### API Version

48.0

#### Available to Guest Users

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Audience getAudience(String communityId, String audienceId, Boolean includeAudienceCriteria)`


#### Parameters

- _communityId_

  - : Type: String

    ID of the Experience Cloud site.

- _audienceId_

  - : Type: String

    ID of the audience.

- _includeAudienceCriteria_

  - : Type: Boolean

    Specifies whether to include audience criteria (`true`) or not (`false`). If unspecified, defaults to `false`.

#### Return Value

Type: [`ConnectApi.Audience`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-audience.md)

### `getAudienceBatch(communityId, audienceIds)`

Get audience information for a comma-separated list of audience IDs.

#### API Version

48.0

#### Available to Guest Users

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.BatchResult[] getAudienceBatch(String communityId, List<String> audienceIds)`


#### Parameters

- _communityId_

  - : Type: String

    ID of the Experience Cloud site.

- _audienceIds_

  - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

    Comma-separated list of audience IDs.

#### Return Value

Type: [`ConnectApi.BatchResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-batch-result.md)[]

The `ConnectApi.BatchResult.getResult()` method returns a [`ConnectApi.Audience`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-audience.md) object and errors for audiences that didn’t load.

### `getAudiences(communityId, ipAddress, domain, userId, publishStatus, includeAudienceCriteria, targetTypes, recordId)`

Get a list of assigned audiences that match the user context and record information.

#### API Version

51.0

#### Available to Guest Users

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.AudienceCollection getAudiences(String communityId, String ipAddress, String domain, String userId, ConnectApi.PublishStatus publishStatus, Boolean includeAudienceCriteria, List<String> targetTypes, String recordId)`


#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_ipAddress_**

Type: String

IP address of the user. If `null`, no audiences with location criteria are returned.

**_domain_**

Type: String

Name of the user’s Salesforce custom domain. If `null`, no audiences with domain criteria are returned.

**_userId_**

Type: String

ID of the user. If `null`, defaults to the ID of the context user.

**_publishStatus_**

Type: [`ConnectApi.PublishStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapipublishstatus)

Publish status of the audience. Values are:

- `Draft`
- `Live`

If `null`, defaults to `Live`.

**_includeAudienceCriteria_**

Type: Boolean

Specifies whether to include audience criteria (`true`) or not (`false`). If unspecified, defaults to `false`.

**_targetTypes_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

Comma-separated list of target types to filter the results. Supported values include:

- `ExperienceVariation` (version 48.0 and later)
- Custom object API names, such as `CustomObjectName__c` (version 48.0 and later)
- `NavigationLinkSet` (version 49.0 and later)
- `Topic` (version 49.0 and later)
- `CollaborationGroup` (version 49.0 and later)
- `KnowledgeArticle` (version 49.0 and later)
- `ContentDocument` (version 49.0 and later)
- `ManagedContent` (version 49.0 and later)
- `Report` (version 49.0 and later)
- `Dashboard` (version 49.0 and later)

If `null`, all target types are returned.

**_recordId_**

Type: String

ID of the record for field based criteria. If `null`, all applicable audiences with field based criteria are returned.

#### Return Value

Type: [`ConnectApi.AudienceCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-audience-collection.md)

### `getAudiences(communityId, ipAddress, domain, userId, publishStatus, includeAudienceCriteria, targetTypes)`

Get a list of assigned audiences that match the user context.

#### API Version

48.0

#### Available to Guest Users

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.AudienceCollection getAudiences(String communityId, String ipAddress, String domain, String userId, ConnectApi.PublishStatus publishStatus, Boolean includeAudienceCriteria, List<String> targetTypes)`


#### Parameters

**_communityId_**

Type: String

ID of the Experience Cloud site.

**_ipAddress_**

Type: String

IP address of the user. If `null`, no audiences with location criteria are returned.

**_domain_**

Type: String

Name of the user’s Salesforce custom domain. If `null`, no audiences with domain criteria are returned.

**_userId_**

Type: String

ID of the user. If `null`, defaults to the ID of the context user.

**_publishStatus_**

Type: [`ConnectApi.PublishStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapipublishstatus)

Publish status of the audience. Values are:

- `Draft`
- `Live`

If `null`, defaults to `Live`.

**_includeAudienceCriteria_**

Type: Boolean

Specifies whether to include audience criteria (`true`) or not (`false`). If unspecified, defaults to `false`.

**_targetTypes_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

Comma-separated list of target types to filter the results. Supported values include:

- `ExperienceVariation` (version 48.0 and later)
- Custom object API names, such as `CustomObjectName__c` (version 48.0 and later)
- `NavigationLinkSet` (version 49.0 and later)
- `Topic` (version 49.0 and later)
- `CollaborationGroup` (version 49.0 and later)
- `KnowledgeArticle` (version 49.0 and later)
- `ContentDocument` (version 49.0 and later)
- `ManagedContent` (version 49.0 and later)
- `Report` (version 49.0 and later)
- `Dashboard` (version 49.0 and later)

If `null`, all target types are returned.

#### Return Value

Type: [`ConnectApi.AudienceCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-audience-collection.md)

### `getTarget(communityId, targetId)`

Get a target.

#### API Version

48.0

#### Available to Guest Users

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Target getTarget(String communityId, String targetId)`


#### Parameters

- _communityId_

  - : Type: String

    ID of the Experience Cloud site.

- _targetId_

  - : Type: String

    ID of the target.

#### Return Value

Type: [`ConnectApi.Target`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-target.md)

### `getTargetBatch(communityId, targetIds)`

Get target information for a comma-separated list of target IDs.

#### API Version

48.0

#### Available to Guest Users

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.BatchResult[] getTargetBatch(String communityId, List<String> targetIds)`


#### Parameters

- _communityId_

  - : Type: String

    ID for an Experience Cloud site, `internal`, or `null`.

- _targetIds_

  - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

    Comma-separated list of target IDs.

#### Return Value

Type: [`ConnectApi.BatchResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-batch-result.md)

The `ConnectApi.BatchResult.getResult()` method returns a [`ConnectApi.Target`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-target.md) object and errors for targets that didn’t load.

### `getTargets(communityId, ipAddress, domain, userId, publishStatus, recordId, targetTypes, includeAudience, includeAllMatchingTargetsWithinGroup, groupNames)`

Get a list of targets that match the user context, based on the assigned audiences that include the user.

#### API Version

48.0

#### Available to Guest Users

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TargetCollection getTargets(String communityId, String ipAddress, String domain, String userId, ConnectApi.PublishStatus publishStatus, String recordId, List<String> targetTypes, Boolean includeAudience, Boolean includeAllMatchingTargetsWithinGroup, List<String> groupNames)`


#### Parameters

**_communityId_**

Type: String

ID of the Experience Cloud site.

**_ipAddress_**

Type: String

IP address of the user. If `null`, no audiences with location criteria are returned.

**_domain_**

Type: String

Name of the user’s Salesforce custom domain. If `null`, no audiences with domain criteria are returned.

**_userId_**

Type: String

ID of the user. If `null`, the default is the ID of the context user.

**_publishStatus_**

Type: [`ConnectApi.PublishStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapipublishstatus)

Publish status of the target. Values are:

- `Draft`
- `Live`

**_recordId_**

Type: String

ID of the record, if you want to specify field based criteria in audiences.

**_targetTypes_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

Comma-separated list of target types to filter the results. Supported values include:

- `ExperienceVariation` (version 48.0 and later)
- Custom object API names, such as `CustomObjectName__c` (version 48.0 and later)
- `NavigationLinkSet` (version 49.0 and later)
- `Topic` (version 49.0 and later)
- `CollaborationGroup` (version 49.0 and later)
- `KnowledgeArticle` (version 49.0 and later)
- `ContentDocument` (version 49.0 and later)
- `ManagedContent` (version 49.0 and later)
- `Report` (version 49.0 and later)
- `Dashboard` (version 49.0 and later)

If `null`, all target types are returned.

**_includeAudience_**

Type: Boolean

Specifies whether to include the matching audience (`true`) or not (`false`). If `null`, the default is `false`.

**_includeAllMatchingTargetsWithinGroup_**

Type: Boolean

Specifies whether to include all the matching targets within a target group (`true`) or not (`false`). If `null`, the default is `false`. If `false`, the first matching target within each group, based on priority within the group, is returned.

**_groupNames_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

A comma-separated list of group names. Groups bundle related target and audience pairs.

#### Return Value

Type: [`ConnectApi.TargetCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-target-collection.md)

### `updateAudience(communityId, audienceId, audience)`

Update an audience.

#### API Version

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Audience updateAudience(String communityId, String audienceId, ConnectApi.AudienceInput audience)`


#### Parameters

- _communityId_

  - : Type: String

    ID of the Experience Cloud site.

- _audienceId_

  - : Type: String

    ID of the audience.

- _audience_

  - : Type: [`ConnectApi.AudienceInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-audience.md)

    A `ConnectApi.AudienceInput` object that defines the updates to the audience.

#### Return Value

Type: [`ConnectApi.Audience`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-audience.md)

### `updateTargets(communityId, target)`

Update targets.

#### API Version

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TargetCollection updateTargets(String communityId, ConnectApi.TargetCollectionUpdateInput target)`


#### Parameters

- _communityId_

  - : Type: String

    ID of the Experience Cloud site.

- _target_

  - : Type: [`ConnectApi.TargetCollectionUpdateInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-target-collection-update.md)

    A `ConnectApi.TargetCollectionUpdateInput` object that defines the updates for the targets.

#### Return Value

Type: [`ConnectApi.TargetCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-target-collection.md)
