---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81fbdfabd229045604b359f05dc0266aabfab222bd6adaa7c3a8c163f9b11b68
title: AssignmentRules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-assignmentrules.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-assignmentrules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de1e533f1650a3ffd2ddf6a684b6eac8e84077ba3385489fe5653ef0c3665075
products:
  - Salesforce Platform
---

# AssignmentRules

Represents assignment rules that allow you to automatically route cases to the appropriate users or queues. You can access rules metadata for all applicable objects, for a specific object, or for a specific rule on a specific object.

The `package.xml` syntax for accessing all assignment rules for all objects is:

```
 <types>
 <members>*</members>
 <name>AssignmentRules</name>
 </types>
```

All rules for a specific object use a similar syntax without the wildcard. For example, all assignment rules for the Case object would use this syntax:

```
 <types>
 <members>Case</members>
 <name>AssignmentRules</name>
 </types>
```

You can also access specific assignment rules for an object. The following example only accesses the “samplerule” and “newrule” assignment rules on the Case object. Notice that for this example the type name syntax is `AssignmentRule` and not `AssignmentRules`.

```
 <types>
 <members>Case.samplerule</members>
 <members>Case.newrule</members>
 <name>AssignmentRule</name>
 </types>
```

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Assignment rules for an object have the suffix `.assignmentRules` and are stored in the `assignmentRules` folder. For example, all Case assignment rules are stored in the `Case.assignmentRules` file.

## Version

Introduced in API version 27.0.

## Fields

### assignmentRule

- **Type:** [AssignmentRule[]](#assignmentrule-type)
- **Required:** No
- **Description:** Represents the definitions of the named assignment rules.

## AssignmentRule Type

Specifies whether the rule is active or not and its definition. Rules are processed in the order they appear within the AssignmentRules container.

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### active

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the assignment rule is active (`true`) or not (`false`).

#### fullName

- **Type:** string
- **Required:** No
- **Description:** Inherited from [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md), this field is defined in the WSDL for this metadata type. It must be specified when creating, updating, or deleting. See `createMetadata()` to see an example of this field specified for a call.

This value can't be `null`.

#### ruleEntry

- **Type:** [RuleEntry[]](#ruleentry-type)
- **Required:** No
- **Description:** Represents the type and description for the assignment rule.

## RuleEntry Type

Represents the fields used by the rule.

### Fields

#### assignedTo

- **Type:** string
- **Required:** No
- **Description:** The name of the user or queue the item is assigned to.

#### assignedToType

- **Type:** AssignToLookupValueType (enumeration of type string)
- **Required:** No
- **Description:** Valid values are: User Queue
- **Possible values:**
  - **User**
  - **Queue**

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
- **Introduced:** API version 32.0
- **Description:** Specifies whether email addresses included on the Cc line of an incoming Email-to-Case or Web-to-Lead message are included on the Cc line of the auto-response to that message (`true`) or not (`false`).

#### overrideExistingTeams

- **Type:** boolean
- **Required:** No
- **Description:** Specifies whether the case team resets when the assignment is done `true`) or if the current team is added to the case instead of replacing the previous team (`false`).

#### replyToEmail

- **Type:** string
- **Required:** No

#### senderEmail

- **Type:** string
- **Required:** No

#### senderName

- **Type:** string
- **Required:** No

#### team

- **Type:** string[]
- **Required:** No
- **Description:** The name of the case team. It can occur 0 or more times.

#### template

- **Type:** string
- **Required:** No
- **Description:** Specifies the template to use for the email that is automatically sent to the designated recipient.

Lightning email templates aren’t packageable. We recommend using a Classic email template.

## Declarative Metadata Sample Definition

The following is an example file showing two assignment rules on the Case object:

```
<AssignmentRules xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <assignmentRule>
        <fullName>samplerule</fullName>
        <active>false</active>
        <ruleEntry>
            <assignedTo>testUser@org.com</assignedTo>
            <assignedToType>User</assignedToType>
            <criteriaItems>
                <field>Case.IsEscalated</field>
                <operation>equals</operation>
                <value>True</value>
            </criteriaItems>
            <template>emailtemplate</template>
        </ruleEntry>
    </assignmentRule>
    <assignmentRule>
        <fullName>Another samplerule</fullName>
        <active>false</active>
        <ruleEntry>
            <assignedTo>otherUser@org.com</assignedTo>
            <assignedToType>User</assignedToType>
            <criteriaItems>
                <field>Case.IsEscalated</field>
                <operation>equals</operation>
                <value>False</value>
            </criteriaItems>
            <template>emailtemplate</template>
        </ruleEntry>
    </assignmentRule>
</AssignmentRules>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

