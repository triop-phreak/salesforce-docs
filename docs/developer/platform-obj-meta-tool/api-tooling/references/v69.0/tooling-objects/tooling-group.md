---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 336ffbbc102287afeaa8735d9eb3b6fb111ee8e4eda1b6643a51a96832ff1817
title: Group
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-group.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8bca9fe280de90d14d00a7cb78e86519caeb2ad18103e54e375590274b94877
products:
  - Salesforce Platform
---

# Group

Represents a set of User records. Groups can contain individual users, other groups, or the users in a particular role or territory. In addition, groups can contain all users below a particular role or territory in the hierarchy.

## Version

Introduced in API version 38.0.

## Supported SOAP API Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Special Access Rules
- As of Spring ’20 and later, only authenticated internal and external users with the View Setup and Configuration permission can access this object.

## Fields

### Description

- **Type:** textarea
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The description of the group.

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Corresponds to **Group Name** in the user interface.

Only your Salesforce org’s internal users can access this field.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

### DoesIncludeBosses

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 18.0
- **Description:** Indicates whether records shared with users in this group are also shared with users higher in the role hierarchy (`true`) or not (`false`). This field is only available for groups of type `Regular` and `Queue`. This field corresponds to the Grant Access Using Hierarchies checkbox on the detail pages of public groups and queues.

For groups of type `Regular`, this field available in API version 18.0 and later and has a default value of `true`.

For groups of type `Queue`, this field is available in API version 67.0 and later. The default value of this field for queues depends on the value of the org-level setting “Grant access using hierarchies by default in new queues.”
- **Default value:** false

### Name

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the group. This value corresponds to the value of the Label field in the user interface.

### RelatedId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Represents the ID of the associated records. For example, for Groups of type “Role,” this field is the ID of the associated UserRole. The `RelatedId` field is polymorphic.
- **Relationship name:** Related
- **Relationship type:** polymorphic
- **Refers to:** ARAccountTypeJunc, Portal, SharingSet, Territory, Territory2, [User](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-user.html), UserRole

### Type

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Type of the group. One of the following values: Only `Regular` can be used when creating a group. The other values are reserved for system-managed groups.
- **Possible values:**
  - **AllCustomerPortal** — AllCustomerPortal — All your Customer Portal or Customer Community Plus users. This type is only available when a Customer Portal or a Customer Site is enabled for your org.
  - **ChannelProgramGroup** — ChannelProgramGroup
  - **CollaborationGroup** — CollaborationGroup — Chatter group.
  - **DataAnalytics** — DataAnalytics
  - **Dynamic** — Dynamic
  - **Manager** — Manager — Public group that includes a user’s direct and indirect managers. This Group is read-only.
  - **ManagerAndSubordinatesInternal** — ManagerAndSubordinatesInternal — Public group that includes a user and the user’s direct and indirect reports. This group is read-only.
  - **Organization** — Organization — Public group that includes all the User records in the organization. This group is read-only.
  - **Participant** — Participant
  - **PRMOrganization** — PRMOrganization — Public group that includes all the partners in an organization that has the partner site or portal feature enabled.
  - **Queue** — Queue — Public group that includes all the User records that are members of a queue.
  - **Regular** — Regular — Standard public group. When you create a group through the create() call, its type must be `Regular`, unless a site or partner portal is enabled for the org. If so, the type can be `Regular` or `PRMOrganization`.
  - **Role** — Role — Public group that includes all the User records in a particular UserRole.
  - **RoleAndSubordinates** — RoleAndSubordinates — Public group that includes all the User records in a particular UserRole and all the User records in any subordinate UserRole. Only available when digital experiences is enabled for your org and Experience Cloud site users are created with external account roles other than a shared person account role.
  - **RoleAndSubordinatesInternal** — RoleAndSubordinatesInternal — Public group that includes all the User records in an internal UserRole, excluding customer and partner roles, and all the User records in any subordinate internal UserRole.
  - **SharingRecordCollGroup** — SharingRecordCollGroup
  - **Territory** — Territory — Public group that includes all the User records in a particular Territory.
  - **TerritoryAndSubordinates** — TerritoryAndSubordinates — Public group that includes all the User records in a particular Territory and all the User records in any subordinate Territory.
  - **SharingRuleGroup** — SharingRuleGroup — Group associated with a criteria-based sharing rule.

