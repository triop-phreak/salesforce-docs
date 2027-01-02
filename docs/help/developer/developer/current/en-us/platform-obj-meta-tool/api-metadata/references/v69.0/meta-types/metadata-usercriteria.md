---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14f3fe32af8629c78f7a142c5753e3d8d3c76374260ec1ce439cd83099ae459c
title: UserCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-usercriteria.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-usercriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fde82699f1a3fbb78aa02e6ef5a85e39a3198dc64aac17f386b98ea4b13d249a
products:
  - Salesforce Platform
---
# UserCriteria

Represents the member criteria to use in Experience Cloud site moderation rules. .

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

UserCriteria components have the suffix `site_name.user_criteria_developer_name.userCriteria` and are stored in the `UserCriteria` folder.

## Version

Introduced in API version 39.0.

## Special Access Rules

To view, create, edit, and delete moderation rules, you need the Manage Experiences or Create and Set Up Experiences permission. As of Spring ’20 and later, only users with permission to edit moderation rules can access this object.

## Fields

### creationAgeInSeconds

- **Type:** int
- **Required:** No
- **Description:** If specified, includes only users that were created within a specific time frame.

### description

- **Type:** string
- **Required:** No
- **Description:** The description of the user criteria.

### lastChatterActivityAgeInSeconds

- **Type:** int
- **Required:** No
- **Description:** If specified, includes only members that have posted or commented in the Experience Cloud site within a specific time frame.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Name of the user criteria.

### profiles

- **Type:** string[]
- **Required:** No

### userTypes

- **Type:** NetworkUserType (enumeration of type string)[]
- **Required:** No
- **Description:** The member type to use in moderation rules. Valid values are:

- Internal
- Customer
- Partner

## Declarative Metadata Sample Definition

The following is an example of a UserCriteria component.

```
<?xml version="1.0" encoding="UTF-8"?>
<UserCriteria xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>Customer and Partner Members</masterLabel>
    <description>Member criteria matches customer and partner member</description>
    <userTypes>Partner</userTypes>
    <userTypes>Customer</userTypes>
</UserCriteria>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

