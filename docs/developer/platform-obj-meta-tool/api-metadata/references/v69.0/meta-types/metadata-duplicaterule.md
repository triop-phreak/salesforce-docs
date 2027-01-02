---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2e28f40371f99e612af391f2a87c60514a669d70460e441fdbb6745aa978933
title: DuplicateRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-duplicaterule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-duplicaterule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9bfb0b41492604c0577a0d69317b51900fcb928e45d207838139f701df1ba0dd
products:
  - Salesforce Platform
---

# DuplicateRule

Represents a rule that specifies how duplicate records in an object are detected.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DuplicateRule components have the `.duplicateRule` suffix and are stored in the `duplicateRules/` directory. The name of the component file is based on the name of the object associated with the rule. For example, the component file name `duplicateRules/Account.Standard_Account_Duplicate_Rule.duplicateRule` describes a duplicate rule component associated with the Account object.

## Version

DuplicateRule components are available in API version 68.0 and later.

## Fields

### actionOnInsert

- **Type:** DupeActionType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Determines what the duplicate rule does when users or the DuplicateRule API try to insert a record that is a duplicate. Valid values are:

- **`Allow`**: For users, if `operationsOnInsert` is set to `alert`, the UI displays the value of `alertText` in a dialog. The dialog prompts users to continue or cancel. If the user chooses to continue, the insertion proceeds. If the user chooses to cancel, the record isn’t inserted.

The DuplicateRule API returns an error code and a message. To complete the insertion, the code must set the `allowSave` field in DuplicateRuleHeader to `true` and reissue the request.

If `operationsOnInsert`isn’t set to `alert`, the UI inserts the record without issuing an alert. The API inserts the record and doesn’t return an error code.
- **`Block`**: For users, the UI displays an error message and prevents them from inserting the new record. The DuplicateRule API returns an error and doesn’t insert the record.

### actionOnUpdate

- **Type:** DupeActionType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Determines what the duplicate rule does when users or the DuplicateRule API try to update a record, and the result is a duplicate. Valid values are:

- **`Allow`**: For users, if `operationsOnUpdate` is set to `alert`, the UI displays the value of `alertText` in a dialog. The dialog prompts users to continue or cancel. If the user chooses to continue, the update proceeds. If the user chooses to cancel, the record isn’t updated.

The DuplicateRule API returns a message. To complete the update, the code must set the `allowSave` field in DuplicateRuleHeader to `true` and reissue the request.

If `operationsOnUpdate`isn’t set to `alert`, the UI updates the record without issuing an alert. The API updates the record and doesn’t return an error code.
- **`Block`**: For users, the UI displays an error message and prevents them from continuing. The DuplicateRule API returns an error.

### alertText

- **Type:** string
- **Required:** Yes
- **Description:** Text that’s sent when the duplicate rule is triggered. The text is only sent if `isActive` is `true`. In the UI, the text displays as a message. The DuplicateRule API returns the message in its response.

You can set a value for `alertText` only when you have `actionOnInsert` or `actionOnUpdate` (or both) set to `Allow`. Otherwise, you receive a validation error when you add or update this component.

### description

- **Type:** string
- **Required:** Yes
- **Description:** Required. Text that describes the duplicate rule. The value is customer-supplied, but isn’t visible in the UI.

### duplicateRuleFilter

- **Type:** [DuplicateRuleFilter](#duplicaterulefilter-type)
- **Required:** Yes
- **Description:** Required. Criteria that define how to find records to consider when looking for duplicates. For example, use `duplicateRuleFilter` to exclude records from the match when looking for duplicates.

### duplicateRuleMatchRules

- **Type:** [DuplicateRuleMatchRule[]](#duplicaterulematchrule-type)
- **Required:** No
- **Description:** Required. One or more [MatchingRule](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-matchingrule.md) components for the DuplicateRule. A `MatchingRule` controls what constitutes a match between records.

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. If `true`, the DuplicateRule detects duplicate records. Otherwise, the rule has no effect.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label for this DuplicateRule. This value is the internal label for the rule.

### operationsOnInsert

- **Type:** string[]
- **Required:** No
- **Description:** Required. Controls the action to take when `actionOnInsert` is set to `Allow` and the duplicate rule is triggered. Either one or both of these values can be set in the array:

- **`alert`**: If set, the action specified in `actionOnInsert` occurs; otherwise, the insert proceeds.
- **`report`**: If set, the insert operation is added to the report of duplicates.

### operationsOnUpdate

- **Type:** string[]
- **Required:** No
- **Description:** Required. Controls the action to take when `actionOnUpdate` is set to `Allow` and the duplicate rule is triggered. Either one or both of these values can be set in the array:

- **`alert`**: If set, the action specified in `actionOnUpdate` occurs; otherwise, the update proceeds.
- **`report`**: If set, the update operation is added to the report of duplicates.

### securityOption

- **Type:** DupeSecurityOptionType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Determines how record sharing rules affect duplicate management. Valid values are:

- **`EnforceSharingRules`**: Sharing rules affect duplicate management. If a duplicate rule is triggered because an insert or update duplicates an existing record, but the running user doesn’t have sharing access to that record, the insert or update proceeds. The sharing rule doesn’t prevent the user from creating or updating the record because the record is hidden from the user. No message is issued.
- **`BypassSharingRules`**: Sharing rules don’t affect duplicate management. If a duplicate rule is triggered because an insert or update duplicates an existing record, sharing rules are ignored, but other access restrictions apply.

### sortOrder

- **Type:** int
- **Required:** Yes
- **Description:** Required. Determines the order in which duplicate rules are applied.

## DuplicateRuleFilter Type

Specifies filter criteria for a DuplicateRule. Salesforce only applies the DuplicateRule if the record matches the criteria.

### Fields

#### booleanFilter

- **Type:** string
- **Required:** Yes
- **Description:** Required. A string of boolean operators that establishes the filter logic for the filter items specified in `duplicateRuleFilterItems`.

#### duplicateRuleFilterItems

- **Type:** [DuplicateRuleFilterItem[]](#duplicaterulefilteritem-type)
- **Required:** No
- **Description:** Required. A list of [DuplicateRuleFilterItem ](#duplicaterulefilteritem-type) components.

## DuplicateRuleFilterItem Type

This type extends the [FilterItem](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customfield.md#filteritem-type) type and inherits all its fields.

### Parent Type

This type extends [FilterItem](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customfield.md#filteritem-type) and inherits its fields.

### Fields

#### sortOrder

- **Type:** int
- **Required:** Yes
- **Description:** Required. The order of this item in the duplicate rule filter.

#### table

- **Type:** string
- **Required:** Yes
- **Description:** Required. The object that has the field specified in the `field` field of [DuplicateRuleFilterItem.](#duplicaterulefilteritem-type) See the documentation for [FilterItem](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customfield.md#filteritem-type) for the definition of `field`.

## DuplicateRuleMatchRule Type

Describes the [MatchingRule](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-matchingrule.md) associated with the `DuplicateRule`. The `MatchingRule` identifies duplicate records.

### Fields

#### matchingRule

- **Type:** string
- **Required:** Yes
- **Description:** Required. Value that corresponds to the value of `developerName` in the [MatchingRule](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-matchingrule.md) for this duplicate rule.

#### matchRuleSObjectType

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the target object of the matching rule. For example, if you define a duplicate rule for Contact records, and you want to match with Lead records, the value of `matchRuleSObjectType` is Lead.

#### objectMapping

- **Type:** [ObjectMapping](#objectmapping-type)
- **Required:** Yes
- **Description:** Required. Foreign key to an [ObjectMapping](#objectmapping) that maps fields from the duplicate rule’s object to fields in the target object specified by `matchRuleSObjectType`.

## ObjectMapping Type

Represents a map of fields in the input object of the DuplicateRule to fields in the output object of DuplicateRule. The input object is the object associated with the DuplicateRule. The output object can be the same object or a different object with similar fields.

For example, you can have a DuplicateRule that looks for duplicates between the Contact object and the Lead object. In this case, the input object is Contact, and the output object is Lead.

### Fields

#### inputObject

- **Type:** string
- **Required:** Yes
- **Description:** Required. The input object for the duplicate rule. The DuplicateRule is associated with this object. For example, if you define a duplicate rule for Contact records, and you want to match with Lead records, the value of `inputObject` is Contact.

#### mappingFields

- **Type:** [ObjectMappingField[]](#objectmappingfield-type)
- **Required:** No
- **Description:** Required. The mapping of source object fields to target object fields for the duplicate rule.

#### outputObject

- **Type:** string
- **Required:** Yes
- **Description:** Required. The output object for the duplicate rule. This value is the same as the value of the `matchRuleSObjectType` field in [DuplicateRuleMatchRule](#duplicaterulematchrule-type). Any duplicate rules that this object has are ignored when the DuplicateRule API uses the ObjectMapping.

## ObjectMappingField Type

A field name in the input object of the DuplicateRule, and the corresponding field name in the output object.

### Fields

#### inputField

- **Type:** string
- **Required:** Yes
- **Description:** Required. Field in the object specified by the `inputObject` field in [ObjectMapping](#objectmapping). This field is mapped to the field in `outputField`, which is assumed to be a field in the object specified by the `outputObject` field in [ObjectMapping](#objectmapping).

#### outputField

- **Type:** string
- **Required:** Yes
- **Description:** Required. Field in the object specified by the `outputObject` field in [ObjectMapping](#objectmapping). The field is mapped to the field name in `inputField`, which is assumed to be a field in the object specified by the `inputObject` in [ObjectMapping](#objectmapping).

## Declarative Metadata Sample Definition

The following is an example of a DuplicateRule component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DuplicateRule xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <actionOnInsert>Allow</actionOnInsert>
    <actionOnUpdate>Allow</actionOnUpdate>
    <alertText>You are creating a duplicate record. Use an existing record instead.</alertText>
    <description>Detects a contact that duplicates a Lead</description>
    <duplicateRuleFilter>
        <booleanFilter xsi:nil="true"/>
        <duplicateRuleFilterItems>
            <field>Username</field>
            <operation>equals</operation>
            <value>user@example.com</value>
            <sortOrder>1</sortOrder>
            <table>User</table>
        </duplicateRuleFilterItems>
    </duplicateRuleFilter>
    <duplicateRuleMatchRules>
        <matchRuleSObjectType>Lead</matchRuleSObjectType>
        <matchingRule>ContactToLeadDuplicate_matching_rule</matchingRule>
        <objectMapping>
            <inputObject>Contact</inputObject>
            <mappingFields>
                <inputField>FirstName</inputField>
                <outputField>FirstName</outputField>
            </mappingFields>
            <mappingFields>
                <inputField>LastName</inputField>
                <outputField>LastName</outputField>
            </mappingFields>
            <outputObject>Lead</outputObject>
        </objectMapping>
    </duplicateRuleMatchRules>
    <isActive>true</isActive>
    <masterLabel>ContactToLeadDuplicate</masterLabel>
    <operationsOnInsert>Alert</operationsOnInsert>
    <operationsOnInsert>Report</operationsOnInsert>
    <operationsOnUpdate>Alert</operationsOnUpdate>
    <operationsOnUpdate>Report</operationsOnUpdate>
    <securityOption>EnforceSharingRules</securityOption>
    <sortOrder>1</sortOrder>
</DuplicateRule>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>ContactToLeadDuplicate</members>
        <name>DuplicateRule</name>
    </types>
    <version>38.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

