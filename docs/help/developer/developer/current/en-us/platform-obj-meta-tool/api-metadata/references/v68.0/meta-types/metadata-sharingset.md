---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b99306a7cf3bdfd588fbb8c92017ead2be0cf0d09b23157bbbf5aef06edfceb6
title: SharingSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-sharingset.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 838cae0e48bd7a3d32fed64abdd9bcf35425c7fcff5d1e7f3cb7a698226c3857
products:
  - Salesforce Platform
---
# SharingSet

Represents a sharing set. A sharing set defines an access mapping that grants portal or community users access to objects that are associated with their accounts or contacts.

For example, you can grant portal or community users access to all cases related to their account record. Similarly, you can grant portal or community users access to all cases related to a parent account that is identified on the user’s account record.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

SharingSet components have the suffix `.sharingSet` and are stored in the `sharingSets` folder.

## Version

Introduced in API version 30.0.

## Special Access Rules

As of Spring ’20 and later, only users with the View Setup and Configuration permission can access this object, and only users with the Manage Sharing permission can edit this object. To create or update sharing sets, you need the Customize Application permission.

Sharing sets are available with these licenses.

- Authenticated Website
- Customer Community Login
- Customer Community Plus
- Partner Community
- Customer Community User
- High Volume Customer Portal
- High Volume Portal
- Overage Authenticated Website User
- Overage High Volume Customer Portal User

## Fields

### accessMappings

- **Type:** [AccessMapping[]](#accessmapping-type)
- **Required:** No
- **Description:** A list of access mappings on a sharing set.

### description

- **Type:** string
- **Required:** No
- **Description:** The sharing set description. Limit: 255 characters.

### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The unique identifier for API access. Corresponds to **Sharing Set Name** on the user interface.

### profiles

- **Type:** string[]
- **Required:** No
- **Description:** The profiles of users that are granted access to the target objects. Profiles must be associated with a license that can use sharing sets. See Special Access Rules for more information.

## AccessMapping Type

AccessMapping

You can grant portal users access to a target object, or to both a target object and its associated objects, such as an account and its contacts and cases. A sharing set can have only one access mapping per object.

### Fields

#### accessLevel

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The target object access level granted to the portal user.
- **Possible values:**
  - **Read**
  - **Edit**

#### object

- **Type:** string
- **Required:** Yes
- **Description:** Required. The target object to which the portal user is gaining access, and refers to one of the following:

- `Account`
- `Campaign`
- `Contact`
- `Case`
- Custom Objects (for example, `ObjA__c`)
- `Opportunity`
- `Order`
- `ServiceContract`
- `User`
- `WorkOrder`

Portal users gain access to all order entitlements and order items under an account to which they have access.

#### objectField

- **Type:** string
- **Required:** Yes
- **Description:** Required. A lookup to the target object, which supports standard or custom fields, or an ID. For accounts or cases associated with entitlements, use `Entitlement.Account` or `Entitlement.Case`.

#### userField

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The user’s lookup to an account, contact, or a standard or custom field derived from an account or contact. Either the user or the user’s manager can be used in the lookup.

`Field` refers to a standard or custom field based on an account or contact.
- **Possible values:**
  - **Account**
  - **Account. Field**
  - **Contact**
  - **Contact. Field**
  - **Contact.RelatedAccount**
  - **Manager.Account**
  - **Manager.Contact**

## Declarative Metadata Sample Definition

The following is an example of a SharingSet component that grants users access to all contacts whose `ReportsTo` fields match the users’ contacts.

```
<?xml version="1.0" encoding="UTF-8"?>
<SharingSet xmlns="http://soap.sforce.com/2006/04/metadata">
  <accessMappings>
    <accessLevel>Read</accessLevel>
    <objectField>ReportsTo</objectField>
    <object>Contact</object>
    <userField>Contact</userField>
  </accessMappings>
  <description>User Access Mapping</description>
  <name>User</name>
  <profiles>customer community user</profiles>
</SharingSet>
```

The following is an example of a SharingSet component that grants users access to all cases that are related to an entitlement, which is associated with the user’s account.

```
<?xml version="1.0" encoding="UTF-8"?>
<SharingSet xmlns="http://soap.sforce.com/2006/04/metadata">
  <name>Case</name>
   <accessMappings>
    <accessLevel>Edit</accessLevel>
    <objectField>Entitlement.Account</objectField>
    <object>Case</object>
    <userField>Account</userField>
  </accessMappings>
</SharingSet>
```

The following is an example of a SharingSet component with a list of access mappings.

```
<?xml version="1.0" encoding="UTF-8"?>
<SharingSet xmlns="http://soap.sforce.com/2006/04/metadata">
  <description>This is a basic sharing set with several access mappings.</description>
  <name>Basic</name>
  <profiles>customer community user</profiles>
  <accessMappings>
    <accessLevel>Read</accessLevel>
    <objectField>Id</objectField>
    <object>Account</object>
    <userField>Account</userField>
  </accessMappings>
  <accessMappings>
    <accessLevel>Edit</accessLevel>
    <objectField>Account</objectField>
    <object>Contact</object>
    <userField>Account</userField>
  </accessMappings>
  <accessMappings>
    <accessLevel>Edit</accessLevel>
    <objectField>Contact</objectField>
    <object>Case</object>
    <userField>Contact</userField>
  </accessMappings>
  <accessMappings>
    <accessLevel>Read</accessLevel>
    <objectField>AccountLookup__c</objectField>
    <object>HVPUAccessible__c</object>
    <userField>Account</userField>
  </accessMappings>
</SharingSet>
```

The following is an example `package.xml` that references the previous definition.

```
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
  <fullName>SharingSetBasic</fullName>
  <types>
    <members>HVPUAccessible__c.AccountLookup__c</members>
    <members>HVPUAccessible__c.ContactLookup__c</members>
    <name>CustomField</name>
  </types>
  <types>
    <members>HVPUAccessible__c</members>
    <name>CustomObject</name>
  </types>
  <types>
    <members>Basic</members>
    <name>SharingSet</name>
  </types>
  <version>30.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

