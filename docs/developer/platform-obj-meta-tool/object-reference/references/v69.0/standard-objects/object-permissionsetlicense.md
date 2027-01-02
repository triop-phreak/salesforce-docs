---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f21946b0516c1f7f2aa52e344f9ae1052aba272843110582eacd85afbe35359
title: PermissionSetLicense
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-permissionsetlicense.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionsetlicense.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b9f393e89ed3f59069724409236774f7667eb19c0bdc76a4bc8c1410029fe0e
products:
  - Salesforce Platform
---
# PermissionSetLicense

Represents a license that’s used to enable one or more users to receive a specified permission without changing their profile or reassigning profiles. You can use permission set licenses to grant access, but not to deny access.

## Version

Introduced in API version 29.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- As of Spring ’20 and later, only your Salesforce org's internal users can access this object.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### ExpirationDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The date at which the permission set license expires.

### IsAvailableForIntegrations

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 53.0
- **Description:** Indicates whether the permission set license is enabled for integrations (`true`) or not (`false`). When this field is set to `true`, Salesforce integration features can access data. The default value is `false`. This field is read-only in the API and can be edited only in Setup.

If integrations are required for feature functionality and the license isn't enabled for integrations, you receive an error when setting up the session-based permission set or executing the feature. Only enable integrations if necessary for the feature.
- **Default value:** false

### IsSupplementLicense

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 55.0
- **Description:** Indicates whether a custom permission set license is a supplement license (`true`) or a foundation license (`false`). The default value is `false`.

This field is only available if the Partner Licensing Platform developer preview is enabled.
- **Default value:** false

  **note:** The Partner Licensing Platform is available as a developer preview. The Partner Licensing Platform isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don't implement functionality developed with these commands or tools in your production package.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the permission set license.

### LicenseExpirationPolicy

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 52.0

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort, Update
- **Description:** The label of the permission set license. Label is **Permission Set License Label**.

### MaximumPermissions&lt;PermissionName&gt;

- **Type:** boolean
- **Properties:** Filter
- **Description:** One field for each permission. For example, `MaximumPermissionsIdentityConnect` corresponds to the “Use Identity Connect” permission.

If `true`, this PermissionSetLicense grants the specified permission. The number of fields varies depending on the permissions available for the organization.

### MigratableLicenses

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 53.0

### PermissionSetLicenseKey

- **Type:** string
- **Properties:** Filter, Group, Sort, Update
- **Description:** A string that uniquely identifies a particular permission set license.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of a permission set license. If `Active`, the permission set license is available. If `Disabled`, the permission set license has expired.

### TotalLicenses

- **Type:** int
- **Properties:** Filter, Group, Sort, Update
- **Description:** The total number of this permission set license that are available to your organization.

### UsedLicenses

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The number of this permission set license that are currently assigned to users.

## Usage

Users with the “View Setup and Configuration” permission can use the PermissionSetLicense object to view the set of currently defined permission set licenses in your organization.

Use the PermissionSetLicense object to query existing permission licenses.

For example, to return a list of all active permission set licenses:

```
SELECT MasterLabel 
FROM PermissionSetLicense
WHERE Status = 'Active'
```

When combined with the PermissionSetLicenseAssign object, you can create a nested query that returns all users assigned to a particular permission set license like “Identity Connect”:

```
SELECT MasterLabel, (SELECT AssigneeId FROM PermissionSetLicenseAssign) 
FROM PermissionSetLicense 
WHERE MaximumPermissionsIdentityConnect=true
```

