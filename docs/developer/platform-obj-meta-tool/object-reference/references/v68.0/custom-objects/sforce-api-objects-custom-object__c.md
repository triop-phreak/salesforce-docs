---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2597a4f57793c7d5df1204a5a6464efc80d2f2dc0303eed4fc33bb16bb3ec58
title: Custom Object __c __c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/custom-objects/sforce-api-objects-custom-object__c.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/custom-objects/sforce-api-objects-custom-object__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7bbb59ae26dd4c801101c0a7673ef38c273c76424f145f36c89fe3472be2801
products:
  - Salesforce Platform
---

# Custom Object \_\_c \_\_c

Represents a custom object.

The custom object name is a variable with the syntax `CUSTOM_OBJECT__c`, where `CUSTOM_OBJECT` is the object’s Name associated with the record, followed by two underscores and `c`. For example, a custom object labeled “Issue” in the Salesforce user interface is `Issue__c` in that organization’s WSDL.

System fields and properties behave the same on custom objects as they do on standard objects, unless otherwise noted in the following details.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ConnectionReceivedId

- **Type**: reference
- **Properties**: Filter, Nillable
- **Description**: ID of the PartnerNetworkConnection that shared this record with your organization. This field is available if you enabled Salesforce to Salesforce.

### ConnectionSentId

- **Type**: reference
- **Properties**: Filter, Nillable
- **Description**: ID of the PartnerNetworkConnection that you shared this record with. This field is available if you enabled Salesforce to Salesforce. This field is supported using API versions earlier than 15.0. In all other API versions, this field’s value is null. You can use the new PartnerNetworkRecordConnection object to forward records to connections.

### CreatedById

- **Type**: reference
- **Properties**: Aggregatable, Defaulted on create, Filter, Group, Sort
- **Description**: ID of the [User](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_user.htm) who created this record.

### CreatedDate

- **Type**: dateTime
- **Properties**: Aggregatable, Defaulted on create, Filter, Sort
- **Description**: Date and time when this record was created.

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Defaulted on createFilter, Group, Restricted picklist, Sort
- **Description**: Available only for orgs with the multicurrency feature enabled. Contains the ISO code for any currency allowed by the organization.

### Id

- **Type**: Id
- **Properties**: Aggregatable, Defaulted on create, Filter, Group, idLookup, Sort
- **Description**: Globally unique string that identifies a record. For information on IDs, see [ID Field Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm#i1435616).

### IsDeleted

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the record has been moved to the Recycle Bin (`true`) or not (`false`). Label is **Deleted**.

### LastActivityDate

- **Type**: dateTime
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Value is one of the following, whichever is the most recent:

  - Due date of the most recent event logged against the object.
  - Due date of the most recently closed task associated with the object.

### LastModifiedDate

- **Type**: dateTime
- **Properties**: Aggregatable, Defaulted on create, Filter, Sort
- **Description**: Date and time when a user last modified this record.

### LastModifiedById

- **Type**: reference
- **Properties**: Aggregatable, Defaulted on create, Filter, Group, Sort
- **Description**: ID of the [User](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_user.htm) who last updated this object.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Aggregatable, Filter, Sort, Nillable
- **Description**: Date and time when the current user last viewed or modified this record, a record related to this record, or a list view. If this value is `null`, the current user has never viewed or modified a record related to this object. This field doesn’t exist on records for a custom object unless a [custom object tab](https://help.salesforce.com/s/articleView?id=platform.creating_custom_object_tabs.htm&type=5) is created for that object. See [Use LastReferencedDate and LastViewedDate fields in a SOQL query](https://help.salesforce.com/s/articleView?id=000382652&type=1).

### LastViewedDate

- **Type**: dateTime
- **Properties**: Aggregatable, Filter, Sort, Nillable
- **Description**: Date and time when the current user last viewed or modified this record. If this value is `null`, the current user has never viewed or modified this record. This field doesn’t exist on records for a custom object unless a [custom object tab](https://help.salesforce.com/s/articleView?id=platform.creating_custom_object_tabs.htm&type=5) is created for that object. See [Use LastReferencedDate and LastViewedDate fields in a SOQL query](https://help.salesforce.com/s/articleView?id=000382652&type=1).

### Name

- **Type**: string
- **Properties**: Aggregatable, Create, Defaulted on create, Filter, Group, idLookup, Sort, Update
- **Description**: Label is **Object Name**. Name of the object. Maximum size is 80 characters. When the object is created using an API `update()` call, and the Name field is null, Salesforce sets the value to the record ID. When the object is created using an API `create()` call, Salesforce sets the initial value to the record ID. You can’t set the Name field to null.

### OwnerId

- **Type**: reference
- **Properties**: Aggregatable, Create, Defaulted on create, Filter, Group, Namepointing, Sort, Update
- **Description**: The ID of the user who currently owns this object. user logged in to the API to perform the `create()` call.
- **Default value**: `the`

### RecordTypeId

- **Type**: reference
- **Properties**: Create, Filter, Nillable, Update
- **Description**: ID of the record type assigned to this object. Create at least one record type before this field appears for custom or standard objects.

### SystemModStamp

- **Type**: dateTime
- **Properties**: Aggregatable, Defaulted on create, Filter, Sort
- **Description**: Date and time when a user or automated process such as a trigger last modified this record. In this context, trigger refers to Salesforce code that runs to implement standard functionality, and not an Apex trigger.
