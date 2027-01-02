---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 652faa0a3b6f8a52a4282e9fb82ddec4aa4e502ef81dc423686c23ef205dae83
title: EscalationRules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-escalationrules.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-escalationrules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c88174a8ed59af92cbdb5ef0d730920c21043a069a44ae48defc6a6fb38ff895
products:
  - Salesforce Platform
---

# EscalationRules

Represents case escalation rules to escalate cases automatically if they aren’t resolved within a certain time. You can access rules metadata for all applicable objects, for a specific object, or for a specific rule on a specific object.

The `package.xml` syntax for accessing all escalation rules for all objects is:

```
 <types>
 <members>*</members>
 <name>EscalationRules</name>
 </types>
```

All rules for a specific object use a similar syntax without the wildcard. For example, all escalation rules for the Case object would use this syntax:

```
 <types>
 <members>Case</members>
 <name>EscalationRules</name>
 </types>
```

You can also access specific escalation rules for an object. The following example only accesses the “samplerule” and “newrule” escalation rules on the Case object. Notice that for this example the type name syntax is `EscalationRule` and not `EscalationRules`.

```
 <types>
 <members>Case.samplerule</members>
 <members>Case.newrule</members>
 <name>EscalationRule</name>
 </types>
```

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

EscalationRules for an object have the suffix `.escalationRules` and are stored in the `escalationRules` folder. For example, all Case escalation rules are stored in the `Case.escalationRules` file.

## Version

Introduced in API version 27.0.

## Fields

### escalationRule

- **Type:** [EscalationRule[]](#escalationrule-type)
- **Required:** No
- **Description:** Represents one escalation rule and specifies whether it’s active or not. Escalation rules are processed in the order they appear in the EscalationRules container.

## EscalationAction Type

Describes the action to take for an escalation rule.

### Fields

#### assignedTo

- **Type:** string
- **Required:** No
- **Description:** The name of the user or queue the item is assigned to.

#### assignedToTemplate

- **Type:** string
- **Required:** No
- **Description:** Specifies the template to use for the email that is automatically sent to the new owner specified by the escalation rule.

Lightning email templates aren’t packageable. We recommend using a Classic email template.

#### assignedToType

- **Type:** AssignToLookupValueType (enumeration of type string)
- **Required:** No
- **Description:** Valid values are: User Queue
- **Possible values:**
  - **User**
  - **Queue**

#### minutesToEscalation

- **Type:** int
- **Required:** No
- **Description:** The number of minutes until the escalation occurs.

#### notifyCaseOwner

- **Type:** boolean
- **Required:** No
- **Description:** Indicates that the owner of the case is notified when the case is escalated `true`) or not (`false`).

#### notifyEmail

- **Type:** string[]
- **Required:** No
- **Description:** Specifies the email address of the user to notify.

#### notifyTo

- **Type:** string
- **Required:** No
- **Description:** Specifies the user to notify.

#### notifyToTemplate

- **Type:** string
- **Required:** No
- **Description:** Specifies the template to user for the notification email.

## EscalationRule Type

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### active

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the escalation rule is active (`true`) or not (`false`).

#### fullName

- **Type:** string
- **Required:** No
- **Description:** Inherited from [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md), this field is defined in the WSDL for this metadata type. It must be specified when creating, updating, or deleting. See `createMetadata()` to see an example of this field specified for a call.

This value can't be `null`.

#### ruleEntry

- **Type:** [RuleEntry[]](#ruleentry-type)
- **Required:** No
- **Description:** Contains the definitions of the rule entries in the escalation rule.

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
- **Description:** The hours when escalation actions are performed. Specify only if `businessHoursSource` is set to `Static`.

#### businessHoursSource

- **Type:** BusinessHoursSourceType (enumeration of type string)
- **Required:** No
- **Description:** Valid values are: None Case Static
- **Possible values:**
  - **None**
  - **Case**
  - **Static**

#### criteriaItems

- **Type:** [FilterItem[]](./metadata-customfield.md#filteritem-type)
- **Required:** No
- **Description:** The items in the list that define the assignment criteria.

#### disableEscalationWhenModified

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the escalation is disabled when the record is modified `true`) or not (`false`).

#### escalationAction

- **Type:** [EscalationAction[]](#escalationaction-type)
- **Required:** No
- **Description:** The actions to perform when the escalation criteria are met.

#### escalationStartTime

- **Type:** EscalationStartTimeType (enumeration of type string)
- **Required:** No
- **Description:** Indicates the start time for the escalation.
- **Possible values:**
  - **CaseCreation**
  - **CaseLastModified**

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

#### senderEmail

- **Type:** string
- **Required:** No

#### senderName

- **Type:** string
- **Required:** No

#### team

- **Type:** string[]
- **Required:** No

#### template

- **Type:** string
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example EscalationRules component:

```
<EscalationRules xmlns="http://soap.sforce.com/2006/04/metadata">
    <escalationRule>
        <fullName>samplerule</fullName>
        <active>false</active>
        <ruleEntry>
            <businessHours>test</businessHours>
            <businessHoursSource>Static</businessHoursSource>
            <criteriaItems>
                <field>Case.Description</field>
                <operation>contains</operation>
                <value>test</value>
            </criteriaItems>
            <escalationAction>
                <assignedTo>someuser@org.com</assignedTo>
                <assignedToTemplate>emailtemplatename</assignedToTemplate>
                <assignedToType>User</assignedToType>
                <minutesToEscalation>1440</minutesToEscalation>
                <notifyCaseOwner>false</notifyCaseOwner>
            </escalationAction>
            <escalationStartTime>CaseLastModified</escalationStartTime>
        </ruleEntry>
    </escalationRule>
</EscalationRules>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

