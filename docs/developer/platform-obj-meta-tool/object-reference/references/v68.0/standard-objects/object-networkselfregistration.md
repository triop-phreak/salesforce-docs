---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e179476e2a3342b4b42a8c059d705d1f4e0e926547da91d2a854e6b6895ba0c1
title: NetworkSelfRegistration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-networkselfregistration.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-networkselfregistration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef71cec6d4018deff4a3c46aebe4c17bf1e4f08ca6e4724f80fae228f0ffbac2
products:
  - Salesforce Platform
---
# NetworkSelfRegistration

Represents the account that self-registering Experience Cloud users are associated with by default.

## Version

Introduced in API version 33.0.

This object is available in API version 34.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the account that self-registering users in the Experience Cloud site are associated with.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ApexHandlerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 44.0
- **Description:** The ID of the Apex handler created by Configurable Self-Reg registration page type.
- **Relationship name:** ApexHandler
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html)

### ExecuteApexHandlerAsId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 44.0
- **Description:** The ID of the user who is executing the configurable self-registration handler.
- **Relationship name:** ExecuteApexHandlerAs
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### NetworkId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of `NetworkId` is unique within your org.

You can use only one account per Experience Cloud site to assign self-registering users.
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### OptionsDisableStandardRgstrComponent

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Determines whether you can use standard Aura and Lightning Web Runtime (LWR) components for self-registration. If this field is `true`, self-registration flows that use these components don’t work.

For more control over self-registration, set this field to `true` if you’re not using the standard self-registration component.

### OptionsIncludePassword

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Option on Configurable Self-Reg registration page. If true, the Include Password field is selected.

### OptionsShowEmail

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Option on Configurable Self-Reg registration page. If true, the Email field appears on the self-registration form.

### OptionsShowFirstName

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Option on the Configurable Self-Reg registration page. If true, the First Name field appears on the self-registration form.

### OptionsShowLastName

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Option on the Configurable Self-Reg registration page. If true, the Last Name field appears on the self-registration form.

### OptionsShowMobilePhone

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Option on the Configurable Self-Reg registration page. If true, the Mobile field appears on the self-registration form.

### OptionsShowNickname

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Option on the Configurable Self-Reg registration page. If true, the Nickname field appears on the self-registration form.

### OptionsShowUsername

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Option on the Configurable Self-Reg registration page. If true, the Username field appears on the self-registration form.

### PermissionSetGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 51.0
- **Description:** ID of the permission set group used for the self registration. This field is a relationship field.
- **Relationship name:** PermissionSetGroup
- **Relationship type:** relationship
- **Refers to:** [PermissionSetGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionsetgroup.html)

### VerificationMethod

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 44.0
- **Description:** The type of verification method that a user must supply when registering, which can be:
- **Possible values:**
  - **SyncEmail** — SyncEmail — User must supply an email address to verify identity.
  - **SMS** — SMS — User must supply a phone number to verify identity.

