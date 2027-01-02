---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43e0d2516573c2c0a76162798c4824141fdfc3380347db69c74206099a6a6e0e
title: AccountRelationshipShareRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-accountrelationshipsharerule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-accountrelationshipsharerule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9975d25bfb7b216dcdbaeef64d277dbf40012b143e319f35347740f4f77e7f17
products:
  - Salesforce Platform
---
# AccountRelationshipShareRule

The rule that determines which object records are shared, how they’re shared, the account relationship type that shares the records, and the level of access granted to the records.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AccountRelationshipShareRule components have the suffix `.accountRelationshipShareRule` and are stored in the `.accountRelationshipShareRules` folder.

## Version

Introduced in API version 45.0.

## Special Access Rules

Access to the AccountRelationshipShareRule type requires orgs to enable the Account Relationships permission. The Manage Experiences permission is required for user access.

## Fields

### accessLevel

- **Type:** string
- **Required:** Yes
- **Description:** Type of access granted by the share rule. Valid values are:

- Read
- Edit

### accountToCriteriaField

- **Type:** string
- **Required:** Yes
- **Description:** Criteria that must be met for the data to be shared. Valid values include any custom or standard lookup to Account or User on top-level objects.

To get the full list for your org, do a Describe on the ARSR entity.

### description

- **Type:** string
- **Required:** No
- **Description:** A meaningful explanation of the sharing rule.

### entityType

- **Type:** string
- **Required:** Yes
- **Description:** The type of data shared by this share rule. Valid values are:

- Account
- Campaign
- Case
- Contact
- Custom Object
- Lead
- Opportunity
- Order
- Quote

API names of top-level custom objects in the org can also be used, for example, CustomObject__c.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The label assigned to the sharing rule to identify it.

### staticFormulaCriteria

- **Type:** string
- **Required:** No
- **Description:** A way to further filter what data gets shared. This string must be a deterministic formula, and spanning isn’t allowed.

### type

- **Type:** string
- **Required:** Yes
- **Description:** Match the type of an account relationship for data to be shared according to the accountToCriteriaField and the staticFormulaCriteria fields.

## Declarative Metadata Sample Definition

The following is an example of an AccountRelationshipShareRule component.

```
<?xml version="1.0" encoding="UTF-8"?>
<AccountRelationshipShareRule xmlns="http://soap.sforce.com/2006/04/metadata">
    <accessLevel>Edit</accessLevel>
    <accountToCriteriaField>Account.OwnerId</accountToCriteriaField>
    <description>TestDescription</description>
    <entityType>Account</entityType>
    <masterLabel>TestName</masterLabel>
    <staticFormulaCriteria>YearStarted = &quot;1980&quot;</staticFormulaCriteria>
    <type>Dealer</type>
</AccountRelationshipShareRule>
```

The following is an example `package.xml` that references the previous definition.

```
<Package>
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>ArsrDevName</members>
        <name>AccountRelationshipShareRule</name>
    </types>
<version>45.0</version>
</Package>
```

This metadata type supports the wildcard character * (asterisk) in the package.xml manifest file.

