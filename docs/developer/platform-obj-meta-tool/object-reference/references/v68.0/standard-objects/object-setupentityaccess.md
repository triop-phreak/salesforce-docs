---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2362d9d8489a5fc07779acc73789060e34d34ee3c53fda96ea7a1a65f02c62cc
title: SetupEntityAccess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-setupentityaccess.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-setupentityaccess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b00232530ac7d52155fb72003582b8c3febaf20d7e6d45b5f9a8ba97917e882
products:
  - Salesforce Platform
---
# SetupEntityAccess

Represents the enabled setup entity access settings (such as for Apex classes) for the parent PermissionSet.

To grant users access to an entity, associate the appropriate SetupEntityAccess record with a PermissionSet that’s assigned to a user.

## Version

Introduced in API version 25.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- As of Spring ’20 and later, only users with "View Setup and Configuration" permission can access this object.

## Fields

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the entity’s parent PermissionSet.

This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [MutingPermissionSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mutingpermissionset.html), [PermissionSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionset.html)

### SetupEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the entity for which access is enabled, such as an Apex class or Visualforce page.
- **Relationship name:** SetupEntity
- **Relationship type:** polymorphic
- **Refers to:** AiBundleDefinition, [ApexClass](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html), [ApexPage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexpage.html), [BotDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botdefinition.html), [ConnectedApplication](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-connectedapplication.html), CustomEntityDefinition, [CustomPermission](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-custompermission.html), [EmailRoutingAddress](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailroutingaddress.html), [ExternalClientApplication](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externalclientapplication.html), ExternalCredentialParameter, [ExternalDataSource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externaldatasource.html), [ExternalSocialAccount](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externalsocialaccount.html), FlowDefinition, GenComputingSummaryDef, LearningContentCollection, [MessagingChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannel.html), [NamedCredential](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-namedcredential.html), [OrgWideEmailAddress](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orgwideemailaddress.html), [ServicePresenceStatus](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicepresencestatus.html), ServiceProvider, [StandardInvocableActionType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-standardinvocableactiontype.html), TabSet

### SetupEntityType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 25.0
- **Description:** The type of setup entity for which access is enabled. Valid values are:

- In API version 64.0 and later, `BotDefinition` for agents
- In API version 28.0 and later, `ConnectedApplication` for OAuth connected apps
- In API version 48.0 and later, `CustomEntityDefinition` for Custom Settings and Custom Metadata Types
- In API version 31.0 and later, `CustomPermission` for custom permissions
- In API version 62.0 and later, `EmailRoutingAddress` for email routing addresses.
- In API version 60.0 and later, `ExternalClientApplication` for external client apps.
- In API version 58.0 and later, `ExternalCredentialParameter` for external credential principals.
- In API version 58.0 and later, `FlowDefinition` for flows
- In API version 62.0 and later, `MessagingChannel` for messaging channels
- In API version 58.0 and later, `OrgWideEmailAddress` for organization-wide email addresses
- In API version 28.0 and later, `ServiceProvider` for service providers
- In API version 60.0 and later, `StandardInvocableActionType` for standard invocable actions.
- In API version 28.0 and later, `TabSet` for apps
- **Possible values:**
  - **ApexClass** — ApexClass
  - **ApexPage** — ApexPage

## Usage

Because SetupEntityAccess is a child of the PermissionSet object, the usage is similar to other PermissionSet child objects like FieldPermissions and ObjectPermissions.

For example, the following code returns all permission sets that grant access to any setup entities for which access is enabled:

```
SELECT Id, ParentId, Parent.Name, SetupEntityId
FROM SetupEntityAccess
```

The following code returns permission sets that grant access only to Apex classes:

```
SELECT Id, ParentId, Parent.Name, SetupEntityId
FROM SetupEntityAccess
WHERE SetupEntityType='ApexClass'
```

The following code returns permission sets that grant access to any setup entities, and are not owned by a profile:

```
SELECT Id, ParentId, Parent.Name, SetupEntityId
FROM SetupEntityAccess
WHERE ParentId
IN (SELECT Id
   FROM PermissionSet
   WHERE isOwnedByProfile = false)
```

You may want to return only those permission sets that have access to a specific setup entity. To do this, query the parent object. For example, this code returns all permission sets that grant access to the `helloWorld` Apex class:

```
SELECT Id, Name,
   (SELECT Id, Parent.Name, Parent.Profile.Name
   FROM SetupEntityAccessItems)
FROM ApexClass
WHERE Name = 'helloWorld'
```

While it’s possible to return permission sets that have access to a `ConnectedApplication`, `ServiceProvider`, or `TabSet` by `SetupEntityId`, it’s not possible to return permission sets that have access to these `SetupEntityType` fields by any other AppMenuItem attribute, such as `Name` or `Description`. For example, to find out if a user has access to the Recruiting app, you’d run two queries. First, query to get the AppMenuItem ID:

```
SELECT Id, Name, Label
FROM AppMenuItem
WHERE Name = 'Recruiting'
```

Let’s say the previous query returned the AppMenuItem `ApplicationId` 02uD0000000GIiMIAW. Using this ID, you can now run a query to find out if a user has access to the Recruiting app:

```
SELECT Id, SetupEntityId, SetupEntityType
FROM SetupEntityAccess
WHERE ParentId
IN
   (SELECT PermissionSetId 
   FROM PermissionSetAssignment
   WHERE AssigneeId = '005D0000001QOzF')
AND (SetupEntityId = '02uD0000000GIiMIAW')
```

