---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c6b5d701babfbd057798400e74b7bcd7a5510237c3ae82e710844065e0d1256
title: DeletedRecord Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-database/deletedrecord/apex-class-database-deletedrecord.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-database-deletedrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04193a7f46c1a159f10f349dcabc88e87c6e252446e4a79c9e5c82d9755d8068
products:
  - Salesforce Platform
---

# DeletedRecord Class

Contains information about a deleted record.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Usage

The `getDeletedRecords` method of the `Database.GetDeletedResult` class returns a list of `Database.DeletedRecord` objects. Use the methods in the `Database.DeletedRecord` class to retrieve details about each deleted record.

## DeletedRecord Methods

The following are methods for `DeletedRecord`. All are instance methods.

-   **[getDeletedDate()](#getdeleteddate)**  


    Returns the deleted date of this record.

-   **[getId()](#getid)**  


    Returns the ID of a record deleted within the time window specified in the `Database.getDeleted` method.


### getDeletedDate()

Returns the deleted date of this record.

#### Signature

`public Date getDeletedDate()`



#### Return Value

Type: [Date](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/date/apex-methods-system-date.md#date-class)

### getId()

Returns the ID of a record deleted within the time window specified in the `Database.getDeleted` method.

#### Signature

`public Id getId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

