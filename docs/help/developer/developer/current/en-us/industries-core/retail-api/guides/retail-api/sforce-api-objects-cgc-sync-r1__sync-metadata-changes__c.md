---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5f1dd64ffd51e34d94ce2158bd1699895f56eff54db00efc92b8d0be454499c
title: cgc_sync__Sync_Metadata_Changes__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgc-sync-r1__sync-metadata-changes__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-metadata-changes__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef1d6d51bfdab9d6e391a55e5b82dea5789bf230460d8eaa1f7b7a1c781d6c7c
products:
  - Consumer Goods
---

# cgc_sync__Sync_Metadata_Changes__c

Stores the timestamps for the changes that are made in the metadata. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Unique identification of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### cgc_sync__DeploymentTimeStamp__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Timestamp of the latest changes in the deployment package.

### cgc_sync__Device_Health_Status_Requires_Alert__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether there’s one or more external devices that have an error or warning status (`true`) or not (`false`).
-   **Default value**: `false`

### cgc_sync__Identifier__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Internal identifier of the client.

### cgc_sync__MobilityThemesTimeStamp__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Timestamp of the latest changes in the theme configuration.

### cgc_sync__NamedQueriesTimeStamp__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Timestamp of the latest changes in the named query configuration.

### cgc_sync__NftsTimeStamp__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Timestamp of the latest changes in the NFT configuration.

### cgc_sync__SyncConfigurationTimeStamp__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Timestamp of the latest changes in the sync configuration.

### cgc_sync__TrackedObjectDescribeTimeStamp__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Timestamp of the client metadata for configured tracked objects.

### cgc_sync__TrackedObjectSettingsTimeStamp__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Timestamp of the latest changes in the tracked object configuration.

### cgc_sync__TranslationTimeStamp__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Timestamp of the latest changes in sync messages.

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, the version details are available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[cgc_sync__Sync_Metadata_Changes__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgc_sync__Sync_Metadata_Changes__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgc_sync__Sync_Metadata_Changes__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgc_sync__Sync_Metadata_Changes__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

