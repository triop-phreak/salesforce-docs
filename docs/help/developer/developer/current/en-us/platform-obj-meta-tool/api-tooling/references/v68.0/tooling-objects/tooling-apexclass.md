---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f1023ac6ecdac42d9452768284862d1c0eac6abfa182fc91d82c440b779bc31
title: ApexClass
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-apexclass.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexclass.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 858c16303760d01b7f9a70190a70bd27f64c4f3cfa3a62d2a2fd1fb587d5598a
products:
  - Salesforce Platform
---
# ApexClass

Represents the saved copy of an Apex class. ApexClass uses the cached version of the class unless one is unavailable.

To edit, save, or compile Apex classes, use [ApexClassMember](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexclassmember.md).

## Version

Introduced in API version 10.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### ApiVersion

- **Type:** double
- **Required:** No
- **Properties:** Create, Filter, Sort, Update
- **Description:** The API version for this class. Every class has an API version specified at creation.

### Body

- **Type:** textarea
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Description:** The data for the Apex class.

### BodyCrc

- **Type:** double
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update
- **Description:** The CRC (cyclic redundancy check) of the class or trigger file

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Group, Nillable
- **Introduced:** API version 29.0
- **Description:** The full name of the associated object in the Metadata API. Use to avoid race conditions on create, before you have IDs.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### IsValid

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether any dependent metadata has changed since the class was last compiled (`true`) or not (`false`). The default value is `false`.
- **Default value:** false

### LengthWithoutComments

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Length of the class without comments.

### ManageableState

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package:

- `beta`
- `deleted`
- `deprecated`
- `deprecatedEditable`
- `installed`
- `installedEditable`
- `released`
- `unmanaged`

This field is available in API version 38.0 and later.
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

### Metadata

- **Type:** complexvalue
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 29.0
- **Description:** An object that describes the version, status, and packaged versions of the corresponding Apex class.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### Name

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the class.

Limit: 255 characters

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values:

- In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There’s an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition organization of the package developer.
- In organizations that aren’t Developer Edition organizations, `NamespacePrefix` is only set for objects that are part of an installed managed package. There’s no namespace prefix for all other objects.

### Status

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 13.0
- **Description:** The current status of the Apex class.
- **Possible values:**
  - **Inactive** — Inactive — This option is unused and is only supported for ApexTrigger. For more information, see the [Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/).
  - **Active** — Active — The class is active.
  - **Deleted** — Deleted — The class is marked for deletion. This status is useful for managed packages, because it allows a class to be deleted when a managed package is updated.

### SymbolTable

- **Type:** complexvalue
- **Required:** No
- **Properties:** Nillable
- **Introduced:** API version 28.0
- **Description:** A complex type that represents all user-defined tokens in the Body of an ApexClass, ApexClassMember, or ApexTriggerMember and their associated line and column locations within the Body.

This field is null if the symbol table can’t be created due to reasons such as:

- Another Apex compilation is in progress and holding a compile lock
- The Apex class is in an invalid state and can’t compile successfully

## Usage

To retrieve information about an Apex class, create an ApexClass object that references it. For example code, see .

To edit, save, or compile Apex classes, use [ApexClassMember](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexclassmember.md).

**note:** If there Isn't a cached version of [SymbolTable](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-symboltable.md), it’s compiled in the background and the query can take longer than expected. The SymbolTable returned from ApexClass doesn't contain references. To retrieve a SymbolTable with references, use [ApexClassMember](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexclassmember.md).

Although Apex classes and triggers have the Create and Update field properties, a runtime exception occurs if you try to create, update, or delete them using the API. Instead, use the Salesforce Extensions for Visual Studio Code or the Ant Migration Tool to create or update Apex classes or triggers. Apex classes and triggers can’t be created, edited, or deleted in a production org. See [Deploying Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_deploying.htm).

