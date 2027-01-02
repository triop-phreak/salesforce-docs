---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e08564fb2df319dfbb9d4e22bad19572265d8c144049965a78be4da31a88f013
title: UserProvMockTarget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userprovmocktarget.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userprovmocktarget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d6f02614a3118528be3b54a8d61885721545b68d7c2dc2c2955265c24940657
products:
  - Salesforce Platform
---
# UserProvMockTarget

Represents an entity for testing user data before committing the data to a third-party system for user provisioning.

During the user provisioning process, user account information is sent to a third-party system to create, update or delete a user account on that system. While configuring user provisioning for your organization using a flow or Apex action, you can use this object to confirm the associated flow or Apex code is sending the desired data. After confirming the correct fields and values, you can update the flow or Apex action to send the data to the target system.

## Version

Introduced in API version 33.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ExternalEmail

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The email address as stored in the target system for the associated user account.

### ExternalFirstName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The first name as stored in the target system for the associated user account.

### ExternalLastName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The last name as stored in the target system for the associated user account.

### ExternalUserId

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The unique identifier for the user as stored in the target system.

### ExternalUsername

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The username as stored in the target system for the associated user account.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The unique name for this object.

