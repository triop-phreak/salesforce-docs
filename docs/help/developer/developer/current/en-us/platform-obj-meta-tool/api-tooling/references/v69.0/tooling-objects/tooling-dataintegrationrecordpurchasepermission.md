---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f41f8ffb372d1b8a0558200bf00930d47702148eb088ffd1bd502498f80d7091
title: DataIntegrationRecordPurchasePermission
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-dataintegrationrecordpurchasepermission.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-dataintegrationrecordpurchasepermission.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2617f394ba54a77fcee4bf55e32ac84b8b1c1ad2ddb1946ac6f4649c3ea3254
products:
  - Salesforce Platform
---
# DataIntegrationRecordPurchasePermission

Represents Lightning Data purchase credits that a Salesforce admin has granted to users.

## Version

Introduced in API version 42.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- As of Spring ’20 and later, only your Salesforce org's internal users can access this object.

## Fields

### ExternalObject

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** This field can hold a single value: the name of the data service record matched to the Salesforce record.

### UserId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of a user to whom purchase credits are assigned.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-user.html)

### UserRecordPurchaseLimit

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of purchase credits assigned to a user.

## Usage

Sample GET response:

```
{
  "attributes" : {
    "type" : "DataIntegrationRecordPurchasePermission",
    "url" : "/services/data/v42.0/tooling/sobjects/DataIntegrationRecordPurchasePermission/0GyR0000000009xKAA"
  },
  "Id" : "0GyR0000000009xKAA",
  "IsDeleted" : false,
  "CreatedDate" : "2017-11-02T22:02:36.000+0000",
  "CreatedById" : "005R0000000F4ItIAK",
  "LastModifiedDate" : "2017-12-12T18:22:35.000+0000",
  "LastModifiedById" : "005R0000000F4ItIAK",
  "SystemModstamp" : "2017-12-12T18:22:35.000+0000",
  "UserId" : "005R0000000F4ItIAK",
  "ExternalObject" : "managedPackageNamespace__CustomObject__x",
  "UserRecordPurchaseLimit" : 300
}
```

