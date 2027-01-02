---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36eaa1622112b093c62de9c8a6e5d4f34a2317a1cf2604681c66bae9051f7f66
title: AutoResponseRules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-autoresponserules.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-autoresponserules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d06cd8cda68ea98bcef35748f19d553bf1ba3dcfbc0215010cb5efd7115742a9
products:
  - Salesforce Platform
---

# AutoResponseRules

Represents an auto-response rule that sets conditions for sending automatic email responses to lead or case submissions based on the attributes of the submitted record. You can access rules metadata for all applicable objects, for a specific object, or for a specific rule on a specific object.

The `package.xml` syntax for accessing all auto-response rules for all objects is:

```
 <types>
 <members>*</members>
 <name>AutoResponseRules</name>
 </types>
```

All rules for a specific object use a similar syntax without the wildcard. For example, all auto-response rules for the Case object would use this syntax:

```
 <types>
 <members>Case</members>
 <name>AutoResponseRules</name>
 </types>
```

You can also access specific auto-response rules for an object. The following example only accesses the “samplerule” and “newrule” auto-response rules on the Case object. Notice that for this example the type name syntax is `AutoResponseRule` and not `AutoResponseRules`.

```
 <types>
 <members>Case.samplerule</members>
 <members>Case.newrule</members>
 <name>AutoResponseRule</name>
 </types>
```

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AutoResponseRules for an object have the suffix `.autoResponseRules` and are stored in the `autoResponseRules` folder. For example, all Case auto-response rules are stored in the `Case.autoResponseRules` file.

## Version

Introduced in API version 27.0.

## Fields

### autoResponseRule

- **Type:** [AutoResponseRule[]](#autoresponserule-type)
- **Required:** No
- **Description:** Represents the definitions of the named auto-response rules.

## AutoResponseRule Type

Represents whether a rule is active or not and the order in which the entry is processed in the rule.

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### active

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the autoresponse rule is active (`true`) or not (`false`).

#### fullName

- **Type:** string
- **Required:** No
- **Description:** Inherited from [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md), this field is defined in the WSDL for this metadata type. It must be specified when creating, updating, or deleting. See `createMetadata()` to see an example of this field specified for a call.

This value can't be `null`.

#### ruleEntry

- **Type:** [RuleEntry[]](#ruleentry-type)
- **Required:** No
- **Description:** Represents the type and description for the auto-response rule.

## RuleEntry Type

Represents the fields used by the rule.

### Fields

#### assignedTo

- **Type:** string
- **Required:** No

#### assignedToType

- **Type:** AssignToLookupValueType (enumeration of type string)
- **Required:** No

#### booleanFilter

- **Type:** string
- **Required:** No
- **Description:** Advanced filter conditions that were specified for the rule.

#### businessHours

- **Type:** string
- **Required:** No

#### businessHoursSource

- **Type:** BusinessHoursSourceType (enumeration of type string)
- **Required:** No

#### criteriaItems

- **Type:** [FilterItem[]](./metadata-customfield.md#filteritem-type)
- **Required:** No
- **Description:** The items in the list that define the assignment criteria.

#### disableEscalationWhenModified

- **Type:** boolean
- **Required:** No

#### escalationAction

- **Type:** [EscalationAction[]](./metadata-escalationrules.md#escalationaction-type)
- **Required:** No

#### escalationStartTime

- **Type:** EscalationStartTimeType (enumeration of type string)
- **Required:** No

#### formula

- **Type:** string
- **Required:** No
- **Description:** The validation formula.

Specify either `formula` or `criteriaItems`, but not both fields.

#### notifyCcRecipients

- **Type:** boolean
- **Required:** No

#### overrideExistingTeams

- **Type:** boolean
- **Required:** No

#### replyToEmail

- **Type:** string
- **Required:** No
- **Description:** The email address that appears in the reply-to header.

#### senderEmail

- **Type:** string
- **Required:** No
- **Description:** The email address of the person or queue sending the email notification.

#### senderName

- **Type:** string
- **Required:** No
- **Description:** The name of the person or queue sending the email notification.

#### team

- **Type:** string[]
- **Required:** No

#### template

- **Type:** string
- **Required:** No
- **Description:** Specifies the template to use for the email that is automatically sent to the designated recipient.

Lightning email templates aren’t packageable. We recommend using a Classic email template.

## Declarative Metadata Sample Definition

The following is an example AutoResponseRules component:

```
<AutoResponseRules xmlns="http://soap.sforce.com/2006/04/metadata">
    <autoResponseRule>
        <fullName>ajbdeploytest2</fullName>
        <active>false</active>
        <ruleEntry>
            <criteriaItems>
                <field>Case.Description</field>
                <operation>contains</operation>
                <value>testing</value>
            </criteriaItems>
            <senderEmail>test@test.org</senderEmail>
            <senderName>tester name j</senderName>
            <replyToEmail>test@@test.org</replyToEmail>
            <template>emailtemplate</template>
        </ruleEntry>
    </autoResponseRule>
</AutoResponseRules>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

