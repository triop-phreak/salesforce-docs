---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98a92f5e58951aee0b78f1d48cf4c0c3fc212bcd31a6a0dee1ffba1be5400e14
title: RoleOrTerritory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-roleorterritory.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-roleorterritory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d200bbfad0d1711154e1cc22f9b31e7d919f59e6cb3b4d32c13aeb006091004d
products:
  - Salesforce Platform
---
# RoleOrTerritory

Represents the common base type and valid values for role or territory.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Version

Introduced in API version 24.0.

You can’t create a RoleOrTerritory component directly. Use the Role or Territory metadata types instead.

## Fields

### caseAccessLevel

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Specifies whether a user can access other users’ cases that are associated with accounts the user owns.

This field is not visible if your organization’s sharing model for cases is Public Read/Write.

If no value is set for this field, this field value uses the default access level that is specified in the Manage Territory page in Setup.
- **Possible values:**
  - **Read**
  - **Edit**
  - **None**

### contactAccessLevel

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Specifies whether a user can access other users’ contacts that are associated with accounts the user owns.

This field is not visible if your organization’s sharing model for contacts is Public Read/Write or Controlled by Parent.

If no value is set for this field, this field value uses the default access level that is specified in the Manage Territory page in Setup.
- **Possible values:**
  - **Read**
  - **Edit**
  - **None**

### description

- **Type:** string
- **Required:** No
- **Description:** The description of the role or territory.

### fullName

- **Type:** string
- **Required:** No
- **Description:** The unique identifier for API access. The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component.

### mayForecastManagerShare

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the forecast manager can manually share their own forecast.

### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the role or territory.

### opportunityAccessLevel

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Specifies whether a user can access other users’ opportunities that are associated with accounts the user owns.

This field is not visible if your organization’s sharing model for opportunities is Public Read/Write.

If no value is set for this field, this field value uses the default access level that is specified in the Manage Territory page in Setup.
- **Possible values:**
  - **Read**
  - **Edit**
  - **None**

## Declarative Metadata Sample Definition

The following is the definition of a role.

```
<?xml version="1.0" encoding="UTF-8"?>
<Role xmlns="http://soap.sforce.com/2006/04/metadata">
    <caseAccessLevel>Edit</caseAccessLevel>
    <contactAccessLevel>Edit</contactAccessLevel>
    <description>Sample Role</description>
    <mayForecastManagerShare>false</mayForecastManagerShare>
    <name>R22</name>
    <opportunityAccessLevel>Read</opportunityAccessLevel>
</Role>
```

The following is the definition of a territory.

```
<?xml version="1.0" encoding="UTF-8"?>
<Territory xmlns="http://soap.sforce.com/2006/04/metadata">
    <accountAccessLevel>Edit</accountAccessLevel>
    <caseAccessLevel>Edit</caseAccessLevel>
    <contactAccessLevel>Edit</contactAccessLevel>
    <description>Sample Territory</description>
    <mayForecastManagerShare>false</mayForecastManagerShare>
    <name>T22name</name>
    <opportunityAccessLevel>Read</opportunityAccessLevel>
</Territory>
```

