---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4f7d731dd6f401b1533d78106e49025f2b3d926bc802baa88994174976ffb9c
title: UserLicense
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userlicense.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userlicense.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 965ceaf7c0268c2b4ef93647ff9d6a77d4589b8ef4b52a85ab31bf0ad0dc1e87
products:
  - Salesforce Platform
---
# UserLicense

Represents a user license in your organization. A user license entitles a user to specific functionality and determines the profiles and permission sets available to the user.

## Version

Introduced in API version 10.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### LicenseDefinitionKey

- **Type:** string
- **Properties:** Filter, Group, Sort, Update

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort, Update
- **Introduced:** API version 32.0
- **Description:** The user license label.

### MonthlyLoginsEntitlement

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 20.0

### MonthlyLoginsUsed

- **Type:** int
- **Properties:** Group, Nillable, Sort
- **Introduced:** API version 20.0

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort, Update
- **Description:** The internal name of the user license.

  **note:** Your organization may also include custom user licenses.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 32.0
- **Description:** The current status of the user license. Valid values for this field are `Active` and `Disabled`.

### TotalLicenses

- **Type:** int
- **Properties:** Filter, Group, Sort, Update
- **Introduced:** API version 32.0
- **Description:** The number of user licenses in the organization.

### UsageType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 28.0

### UsedLicenses

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 32.0
- **Description:** The number of user licenses that are assigned to active users in the organization.

This field isn’t filterable in API version 64.0 or later when using it in a WHERE clause in a SOQL query. Instead, you have to process the data after fetching all the records.

### UsedLicensesLastUpdated

- **Type:** datetime
- **Properties:** Filter, Sort
- **Introduced:** API version 41.0

## Usage

Users with the “View Setup and Configuration” permission can use the UserLicense object to view the set of currently defined user licenses in your organization.

The UserLicense object is currently used by bulk user creation to determine the user license to which each profile and permission set belongs. For example, if you use the API to create portal users and you want to know which profile belongs to each portal user license, you can query this object for each profile and check the `LicenseDefinitionKey` to identify the associated user license.

