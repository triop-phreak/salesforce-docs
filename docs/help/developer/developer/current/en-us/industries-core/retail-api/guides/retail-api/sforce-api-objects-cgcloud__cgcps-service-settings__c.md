---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12aa3d2a8f2b69191c6da10d1a191c4ca34c5ef4c2dc747e474305dd325dd3f1
title: cgcloud__CGCPS_Service_Settings__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cgcloud__cgcps-service-settings__c.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__cgcps-service-settings__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ce4ecaeba93ff1aa15681e43e343b04590be18b99a760047d0466247ac6b216
products:
  - Consumer Goods
---

# cgcloud__CGCPS_Service_Settings__c

Use this custom setting to either enable or disable CGCPS service data mocking. With this setting, you can develop non-CGCPS service-enabled orgs. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Name of this record.

### SetupOwnerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the setup owner.

    This is a polymorphic relationship field.

-   **Relationship Name**: SetupOwner
-   **Relationship Type**: Lookup
-   **Refers To**: Organization, Profile, User

### cgcloud__CGCPS_Service_Mocking_Enabled__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: When selected, this setting delivers mock data instead of data from CGCPS service endpoints. Use this setting if your org isn't configured to pull data from CGCPS services.
-   **Default value**: `false`

## Associated Objects

### Associated Objects

This object has these associated objects. If the API version isn’t specified, they are available in the same API versions as this object. Otherwise, they are available in the specified API version and later.

-   **[cgcloud__CGCPS_Service_Settings__cChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[cgcloud__CGCPS_Service_Settings__cFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[cgcloud__CGCPS_Service_Settings__cHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the tracked fields of the object.
-   **[cgcloud__CGCPS_Service_Settings__cOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[cgcloud__CGCPS_Service_Settings__cShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

