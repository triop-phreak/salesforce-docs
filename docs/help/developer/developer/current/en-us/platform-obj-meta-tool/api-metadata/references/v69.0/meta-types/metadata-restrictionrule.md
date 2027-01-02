---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ebbb51a655b731a7f259a69d4c5f0c0b984134c85fe2797e9849fa3cfcf6051
title: RestrictionRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-restrictionrule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-restrictionrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bac375e1148f2ed8ee2d80cc9712fb8cbb23ea7d7b3240b5ce89c67a548cc16
products:
  - Salesforce Platform
---
# RestrictionRule

Represents a restriction rule or a scoping rule. A restriction rule has `enforcementType` set to `Restrict` and controls the access that specified users have to designated records. A scoping rule has `enforcementType` set to `Scoping` and controls the default records that your users see without restricting access.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

RestrictionRule components have the suffix `.rule` and are stored in the `restrictionRules` folder.

## Version

Introduced in API version 52.0.

## Special Access Rules

Only users with the View Restriction and Scoping Rules permission can view restriction rules and scoping rules via the API. Only users with the Manage Sharing permission can view, create, update, and delete restriction rules and scoping rules.

## Fields

### active

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether the rule is active (`true`) or not (`false`). The default value is `false`.

### dataspaceScope

- **Type:** string
- **Required:** No

### description

- **Type:** string
- **Required:** No
- **Description:** Required. The description of the rule.

### enforcementType

- **Type:** EnforcementType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of rule.
- **Possible values:**
  - **FieldRestrict** — Don’t use.
  - **Restrict** — Restriction rule.
  - **Scoping** — Scoping rule.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the rule.

### recordFilter

- **Type:** string
- **Required:** Yes
- **Description:** Required. The criteria that determine which records are accessible via the rule.

### targetEntity

- **Type:** string
- **Required:** Yes
- **Description:** Required. The object for which you're creating the rule. We recommend that you don’t edit this field after the rule is created.

If `enforcementType` is set to `Restrict`, custom objects, external objects, and these objects are supported:

- Contract
- Event
- Quote
- Task
- TimeSheet
- TimeSheetEntry

If `enforcementType` is set to `Scoping`, custom objects and these objects are supported:

- Account
- Case
- Contact
- Event
- Lead
- Opportunity
- Task

### userCriteria

- **Type:** string
- **Required:** No
- **Description:** Required. The users that this rule applies to, such as all active users or users with a specified role or profile.

### version

- **Type:** int
- **Required:** Yes
- **Description:** Required. The rule's version number.

## Declarative Metadata Sample Definition

The following is an example of a RestrictionRule component representing a restriction rule.

```
<?xml version="1.0" encoding="UTF-8"?>
<RestrictionRule xmlns="http://soap.sforce.com/2006/04/metadata">
    <active>true</active>
    <description>Allows users with a specific profile to see only tasks that they own.</description>
    <enforcementType>Restrict</enforcementType>
    <masterLabel>Tasks You Own</masterLabel>
    <recordFilter>OwnerId = $User.Id</recordFilter>
    <targetEntity>Task</targetEntity>
    <userCriteria>$User.ProfileId = '00exxxxxxxxxxxx'</userCriteria>
    <version>1</version>
</RestrictionRule>
```

The following is an example of a RestrictionRule component representing a scoping rule.

```
<?xml version="1.0" encoding="UTF-8"?>
<RestrictionRule xmlns="http://soap.sforce.com/2006/04/metadata">
    <active>true</active>
    <description>View tasks contacts from Department A.</description>
    <enforcementType>Scoping</enforcementType>
    <masterLabel>SR for Department A contacts</masterLabel>
    <recordFilter>Department=$User.Department</recordFilter>
    <targetEntity>Contact</targetEntity>
    <userCriteria>$User.UserRoleId = '00Exxxxxxxxxxxx'</userCriteria>
    <version>1</version>
</RestrictionRule>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>RestrictionRule</name>
    </types>
    <version>55.0</version>
</Package>
```

