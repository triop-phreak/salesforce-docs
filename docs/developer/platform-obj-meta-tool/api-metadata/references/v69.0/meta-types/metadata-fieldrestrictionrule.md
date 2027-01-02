---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5b8adbeb8a505f6be9e253459e6b903a7e933c6173410623931fef2cc018efe
title: FieldRestrictionRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-fieldrestrictionrule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-fieldrestrictionrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bed59958e3d3478cf70764c665984d2307047da335d67b56019238fc847ec071
products:
  - Salesforce Platform
---

# FieldRestrictionRule

Represents a field visibility rule that controls whether a field is visible to a user, based on the field’s inclusion in a field set. If Enhanced Personal Information Management setting was enabled before Spring ’22, field visibility is based on the field’s compliance categorization.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

FieldRestrictionRule components have the suffix `.rule` and are stored in the `fieldRestrictionRules` folder.

## Version

Introduced in API version 52.0.

## Special Access Rules

- To access this type, you must have the Manage Sharing permission.
- To create and manage Employee field visibility rules, you must be assigned a Workplace Command Center permission set license and the Provides access to Workplace Command Center features system permission.
- To create and manage User field visibility rules, you must enable Digital Experiences and the Enhanced Personal Information Management feature.

## Fields

### active

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether the rule is active (`true`) or not (`false`). The default value is `false`.

### classification

- **Type:** string[]
- **Required:** No
- **Description:** Required. The data classification compliance categorization or field set that is targeted by the rule. The rule applies to fields that are marked with this categorization or included in this field set. If you enabled Enhanced Personal Information Management before Spring ‘22 (API version 54.0), you can use Salesforce's default compliance categorization values or values that you add yourself. If you enabled Enhanced Personal Information Management after Spring ‘22 (API version 54.0), use the PersonalInfo_EPIM field set or a field set that you add yourself.

### classificationType

- **Type:** ClassificationType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** The type of classification method used in your org. If you enabled Enhanced Personal Information Management before Spring ‘22 (API version 54.0), use `ComplianceCategory`. If you enabled Enhanced Personal Information Management after Spring ‘22, use `FieldSet`. The default value is `ComplianceCategory`.
- **Possible values:**
  - **ComplianceCategory**
  - **FieldSet**

### description

- **Type:** string
- **Required:** No
- **Description:** Required. The description of the rule.

### enforcementType

- **Type:** EnforcementType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of rule.
- **Possible values:**
  - **FieldRestrict** — Field visibility rule. Only this value is valid.
  - **Restrict** — Do not use.
  - **Scoping** — Do not use.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the rule.

### recordFilter

- **Type:** string
- **Required:** Yes
- **Description:** Required. The criteria that determine which fields are visible to the specified users. For example, the field can check if the logged-in user matches the Employee’s ID.

### targetEntity

- **Type:** string
- **Required:** Yes
- **Description:** Required. The object for which you're creating the rule. Only the Employee and User objects are supported.

### userCriteria

- **Type:** string
- **Required:** Yes
- **Description:** Required. The users that this rule applies to, such as all active users or users with a specified role or profile.

### version

- **Type:** int
- **Required:** Yes
- **Description:** Required. The rule's version number.

## Declarative Metadata Sample Definition

The following is an example of a FieldRestrictionRule component, which uses the ComplianceCategory classification type. The classification value is one of Salesforce's default compliance categorization values, but you can create a custom compliance categorization value to use instead.

```
<?xml version="1.0" encoding="UTF-8"?>
<FieldRestrictionRule xmlns="http://soap.sforce.com/2006/04/metadata">
    <active>true</active>
    <classification>PII</classification>
    <classificationType>ComplianceCategory</classificationType>
    <description>Is Owner of Employee</description>
    <enforcementType>FieldRestrict</enforcementType>
    <masterLabel>Is Owner Field Restriction Rule</masterLabel>
    <recordFilter>OwnerId = $User.Id</recordFilter>
    <targetEntity>Employee</targetEntity>
    <userCriteria>$User.IsActive = true</userCriteria>
    <version>1</version>
</FieldRestrictionRule>
```

The following is an example of a FieldRestrictionRule component, which uses the FieldSet classification type. The classification value is Salesforce's default field set for personal information, but you can create a field set to use instead.

```
<?xml version="1.0" encoding="UTF-8"?>
<FieldRestrictionRule xmlns="http://soap.sforce.com/2006/04/metadata">
    <active>true</active>
    <classification>PersonalInfo_EPIM</classification>
    <classificationType>FieldSet</classificationType>
    <description>Is Owner of Employee</description>
    <enforcementType>FieldRestrict</enforcementType>
    <masterLabel>Is Owner Field Restriction Rule</masterLabel>
    <recordFilter>OwnerId = $User.Id</recordFilter>
    <targetEntity>Employee</targetEntity>
    <userCriteria>$User.IsActive = true</userCriteria>
    <version>1</version>
</FieldRestrictionRule>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>FieldRestrictionRule</name>
    </types>
    <version>52.0</version>
</Package>
```

