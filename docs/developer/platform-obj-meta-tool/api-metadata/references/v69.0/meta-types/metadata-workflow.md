---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 779280f73018a5cf31b5814415b2ae93e7bdb211b25db3914cdaf156198c0164
title: Workflow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-workflow.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-workflow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a62b5ac80a4e1d437f452113008be2a6b5132712c280189abbdacd74eacff68
products:
  - Salesforce Platform
---
# Workflow

Represents the metadata associated with a workflow rule. A workflow rule sets workflow actions into motion when its designated conditions are met. You can configure workflow actions to execute immediately when a record meets the conditions in your workflow rule, or set time triggers that execute the workflow actions on a specific day. Use this metadata type to create, update, or delete workflow rule definitions.

For more information, see Workflow in Salesforce Help. 

When using a manifest file, retrieve all workflow components using this code.

```
<types>
 <members>*</members>
 <name>Workflow</name>
</types>
```

This metadata type represents the valid types of workflow rules and actions associated with a standard or custom object.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Workflow files have the suffix `.workflow`. There’s one file per standard or custom object that has workflow. These files are stored in the `workflows` directory of the corresponding package.

## Version

Workflow rules are available in API version 13.0 and later.

## Fields

### alerts

- **Type:** [WorkflowAlert[]](#workflowalert-type)
- **Required:** No
- **Description:** An array of all alerts for the object associated with the workflow.

### fieldUpdates

- **Type:** [WorkflowFieldUpdate[]](#workflowfieldupdate-type)
- **Required:** No
- **Description:** An array of all field updates for the object associated with the workflow.

### flowActions

- **Type:** [WorkflowFlowAction[]](#workflowflowaction-type)
- **Required:** No
- **Introduced:** API version 30.0
- **Description:** An array of flow triggers for the object associated with the workflow. The pilot program for flow trigger workflow actions is closed. If you already enabled the pilot in your org, you can continue to create and edit flow trigger workflow actions. If you didn’t enable the pilot, use Flow Builder to create a record-triggered flow, or use Process Builder to launch a flow from a process.

### flowAutomation

- **Type:** [WorkflowFlowAutomation[]](#workflowflowautomation-type)
- **Required:** No

### fullName

- **Type:** string
- **Required:** No
- **Description:** The developer name used as a unique identifier for API access. The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component.

### knowledgePublishes

- **Type:** [WorkflowKnowledgePublish[]](#workflowknowledgepublish-type)
- **Required:** No
- **Introduced:** API version 27.0
- **Description:** An array of Salesforce Knowledge Workflow Publishes associated with the workflow.

### outboundMessages

- **Type:** [WorkflowOutboundMessage[]](#workflowoutboundmessage-type)
- **Required:** No
- **Description:** An array of all the outbound messages for the object associated with the workflow.

### rules

- **Type:** [WorkflowRule[]](#workflowrule-type)
- **Required:** No
- **Description:** An array of all the objects associated with the workflow.

### send

- **Type:** [WorkflowSend[]](#workflowsend-type)
- **Required:** No

### tasks

- **Type:** [WorkflowTask[]](#workflowtask-type)
- **Required:** No
- **Description:** An array of all the tasks for the object associated with the workflow.

## WorkflowActionReference Type

WorkflowActionReference represents one of the workflow actions.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the workflow action.

#### type

- **Type:** WorkflowActionType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Available types of workflow actions:

The pilot program for flow trigger workflow actions is closed. If you already enabled the pilot in your org, you can continue to create and edit flow trigger workflow actions. If you didn't enable the pilot, use Flow Builder to create a record-triggered flow, or use Process Builder to launch a flow from a process.
- **Possible values:**
  - **Alert**
  - **FieldUpdate**
  - **FlowAction** — Available in API version 30.0 and later
  - **OutboundMessage**
  - **Task**

## WorkflowAlert Type

WorkflowAlert represents an email alert associated with a workflow rule.

### Parent Type

This type extends WorkflowAction and inherits its fields.

### Fields

#### ccEmails

- **Type:** string[]
- **Required:** No
- **Description:** Additional email addresses. This field is similar to the CC field in email clients.

For the email to be sent successfully, set a value for `ccEmails` or `recipients`. You can set values for both fields. The value of `ccEmails` can include up to 5 different email addresses.

#### description

- **Type:** string
- **Required:** Yes
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### fullName

- **Type:** string
- **Required:** No
- **Description:** Required. The developer name used as a unique identifier for API access. The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component.

#### protected

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this component is protected (`true`) or not (`false`). Protected components can’t be linked to or referenced by components created in the installing organization.

#### recipients

- **Type:** [WorkflowEmailRecipient[]](#workflowemailrecipient-type)
- **Required:** No
- **Description:** The recipients for the email.

For the email to be sent successfully, set a value for `ccEmails` or `recipients`. You can set values for both fields.

#### senderAddress

- **Type:** string
- **Required:** No
- **Description:** The address in the From field for the email alert. With this address, you can use a standard global email address for your organization, such as `support@company.com`, instead of the default From field, which is the email address of the person who updates the record. You can only specify a value in this field if the `senderType` is set to `OrgWideEmailAddress`. See Organization-Wide Email Addresses in Salesforce Help.

#### senderType

- **Type:** ActionEmailSenderType (enumeration of type string)
- **Required:** No
- **Description:** The email used as the sender’s From and Reply-To addresses. These values are valid.
- **Possible values:**
  - **CurrentUser** — The email address of the person updating the record. This value is the default setting.
  - **DefaultWorkflowUser** — The email address of the default workflow user. If the email alert is installed from a package, this field value is changed to `CurrentUser`.
  - **OrgWideEmailAddress** — A verified global email address for your organization, such as `support@company.com`.

#### template

- **Type:** string
- **Required:** Yes
- **Description:** Required. Named reference to an EmailTemplate. This email template isn’t required to exist in the zip file, but it must exist in Metadata API.

Lightning email templates aren’t packageable. We recommend using a Classic email template.

## WorkflowEmailRecipient Type

WorkflowEmailRecipient represents a recipient for an email alert associated with a workflow rule.

### Fields

#### field

- **Type:** string
- **Required:** No
- **Description:** Name of the field referenced in `type`. The field named is of the type specified in `type`.

#### recipient

- **Type:** string
- **Required:** No
- **Description:** The recipients for the email. Depending on the type selected, this field is required.

#### type

- **Type:** ActionEmailRecipientTypes (enumeration of type string)
- **Required:** Yes
- **Description:** Named reference to an EmailTemplate component.
- **Possible values:**
  - **accountOwner** — The email is sent to the record’s account owner. For example, the Account owner for an Opportunity.
  - **accountTeam** — Only applicable on the Account object. The email is sent to everyone on that Account’s account team.
  - **campaignMemberDerivedOwner** — Emails are sent to lead and contact owners when contacts are added to a campaign or in response to a campaign.
  - **contactLookup** — The email is sent to a contact whose value is looked up from a field on the record. For this value, the `field` field must reference a Contact.
  - **creator** — The email is sent to the record’s creator.
  - **customerPortalOwner** — The email is sent to a specific self-service portal user. For this value, the recipient field must reference a self-service portal user by their username.
  - **email** — The email is sent to an email address whose value is looked up from a field on the record. For this value, the `field` field must reference an email field.
  - **group** — The email is sent to all users in a group. For this value, the recipient field must reference a group by group name.
  - **opportunityTeam** — Only applicable on the Opportunity object. The email is sent to everyone on that Opportunity’s opportunity team.
  - **owner** — The email is sent to the record’s owner.
  - **partnerUser** — The email is sent to a specific partner user. For this value, the recipient field must reference a partner user by username.
  - **portalRole** — Like `role`, but for portal roles only.
  - **portalRoleSubordinates** — Like `roleSubordinates`, but for portal roles only.
  - **role** — The email is sent to all users in a role. For this value, the recipient field must reference a role name in the role hierarchy.
  - **roleSubordinates** — The email is sent to all users in a role subordinate. For this value, the recipient field must reference a role.
  - **roleSubordinatesInternal** — Like `roleSubordinates`, but for internal portal roles only.
  - **user** — The email is sent to a specific user. For this value, the recipient field must reference a user by username.
  - **userLookup** — The email is sent to a user whose value is looked up from a field on the record. For this value, the `field` field must reference a user foreign key field.

## WorkflowFieldUpdate Type

WorkflowFieldUpdate represents a workflow field update. With field updates, you can automatically update a field value to one that you specify when a workflow rule is triggered.

### Parent Type

This type extends WorkflowAction and inherits its fields.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** The description of the field update. This information is useful to track the reasoning for initially configuring the field update.

#### field

- **Type:** string
- **Required:** Yes
- **Description:** Required. The field on the object for the workflow to be updated.

#### formula

- **Type:** string
- **Required:** No
- **Description:** If the `operation` field value is `Formula`, the formula used to compute the new field value.

#### fullName

- **Type:** string
- **Required:** No
- **Description:** Required. The developer name used as a unique identifier for API access. The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component.

#### literalValue

- **Type:** string
- **Required:** No
- **Description:** If the `operation` field value is `Literal`, the literal value for the field.

#### lookupValue

- **Type:** string
- **Required:** No
- **Description:** If the `operation` field value is `lookupValue`, the lookup value that is referenced.

#### lookupValueType

- **Type:** LookupValueType (enumeration of type string)
- **Required:** No
- **Description:** The type of object that the `lookupValue` field value is referencing.
- **Possible values:**
  - **Queue**
  - **RecordType**
  - **User**

#### name

- **Type:** string
- **Required:** Yes

#### notifyAssignee

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Notify the assignee when the field is updated.

#### operation

- **Type:** FieldUpdateOperation (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The operation that computes the value with which to update the field.
- **Possible values:**
  - **Formula** — Indicates the field is set to a formula. If set, the formula must be a valid formula.
  - **Literal** — Indicates the field is set to a literal value. If set, the literalValue must be a valid literal value for this field.
  - **LookupValue** — Similar to Literal, but for an object reference, such as a contact, user, or account. If set, the `lookupValue` element must be set. Only User is supported in the current API.
  - **NextValue** — Indicates that the field will be set to its next value. Only allowed when the field update references a picklist.
  - **Null** — Indicates that the field is set to null.
  - **PreviousValue** — Indicates that the field is set to its previous value. Only allowed when the field update references a picklist.

#### protected

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this component is protected (`true`) or not (`false`). Protected components can’t be linked to or referenced by components created in the installing organization.

#### reevaluateOnChange

- **Type:** boolean
- **Required:** No
- **Description:** When set to `true`, if the field update changes the field’s value, all workflow rules on the associated object are reevaluated. Any workflow rules whose criteria are met as a result of the field value change are triggered.

If any of the triggered workflow rules result in another field update that’s also enabled for workflow rule reevaluation, a domino effect occurs, and more workflow rules can be reevaluated as a result of the newly triggered field update. This cascade of workflow rule reevaluation and triggering can happen up to 5 times after the initial field update that started it.

#### targetObject

- **Type:** string
- **Required:** No
- **Description:** Object set if the change is detected on a child record. If set, the object points to the foreign key reference on the child object that points to the parent. For example, if `EmailMessage` child record is changed, `EmailMessage.ParentId` points to the `Case` parent. This field is named `sourceField` before version 14.0. The field name change is automatically handled between versions and doesn’t require any manual editing of existing XML component files.

## WorkflowFlowAction Type

Represents a flow trigger, which is a workflow action that launches a flow. For more information, see these topics in Salesforce Help.

- Define a Flow Trigger for Workflow (Pilot)
- Flow Trigger Considerations (Pilot)

**note:** - The pilot program for flow trigger workflow actions is closed. If you already enabled the pilot in your org, you can continue to create and edit flow trigger workflow actions. If you didn’t enable the pilot, use Flow Builder to create a record-triggered flow, or use Process Builder to launch a flow from a process.
- Test mode for flow triggers isn’t supported in the Metadata API. If you want a flow trigger to run the latest flow version when an administrator causes the workflow rule to fire, enable test mode via the user interface after deployment.

### Parent Type

This type extends WorkflowAction and inherits its fields.

### Version

Introduced in API version 30.0.

**note:** The pilot program for flow trigger workflow actions is closed. If you already enabled the pilot in your org, you can continue to create and edit flow trigger workflow actions. If you didn’t enable the pilot, use Flow Builder to create a record-triggered flow, or use Process Builder to launch a flow from a process. Test mode for flow triggers isn’t supported in the Metadata API. If you want a flow trigger to run the latest flow version when an administrator causes the workflow rule to fire, enable test mode via the user interface after deployment.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** Describes the flow trigger.

#### flow

- **Type:** string
- **Required:** Yes
- **Description:** Required. API name of the flow that this workflow action launches.

#### flowInputs

- **Type:** [WorkflowFlowActionParameter[]](#workflowflowactionparameter-type)
- **Required:** No
- **Description:** An array of values to pass into flow variables when launching the flow.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the flow trigger.

#### language

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

#### protected

- **Type:** boolean
- **Required:** Yes
- **Description:** Reserved for future use.

## WorkflowFlowActionParameter Type

Represents a value specified in the flow trigger that is passed into a variable when launching the flow.

**note:** The pilot program for flow trigger workflow actions is closed. If you already enabled the pilot in your org, you can continue to create and edit flow trigger workflow actions. If you didn’t enable the pilot, use Flow Builder to create a record-triggered flow, or use Process Builder to launch a flow from a process.

**note:** The pilot program for flow trigger workflow actions is closed. If you already enabled the pilot in your org, you can continue to create and edit flow trigger workflow actions. If you didn’t enable the pilot, use Flow Builder to create a record-triggered flow, or use Process Builder to launch a flow from a process.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. API name of the flow variable.

The flow variable must have `isInput` set to `True`.

#### value

- **Type:** string
- **Required:** No
- **Description:** Required. Value to assign to the flow variable when launching the flow.

If the variable's data type is sObject, `value` must be a merge field that identifies a record—or a lookup relationship field that references a record—of the same object type as the variable. For example:

- `{!this}`—Identifies the record that fired the workflow rule.
- `{!Contact}`—Identifies the contact associated with the record that fired the workflow rule.
- `{!Asset.Account}`—Identifies the account associated with the asset that is associated with the record that fired the workflow rule.
- `{!SomeObject__r}`—Uses a lookup relationship field to identify a custom object record associated with the record that fired the workflow rule.

For variables of other data types, you can enter a merge field or a literal value. Manually enter a literal value when the variable requires the same value every time the flow is launched, regardless of which record fired the workflow rule. For example, you can enter `true` or `false` for a variable of type Boolean.

Supported merge fields identify a global variable or a field of the same data type as the flow variable. For example:

- `{!Id}`—ID of the record that fired the workflow rule.
- `{!Account.Owner.Email}`—Email address of the account owner for the account associated with the record that fired the workflow rule.
- `{!$Organization.Country}`—Country of the organization.

## WorkflowFlowAutomation Type

### Parent Type

This type extends WorkflowAction and inherits its fields.

### Fields

#### activeOrLastInactiveVersion

- **Type:** string
- **Required:** No

#### activeOrLatestVersion

- **Type:** string
- **Required:** No

#### activeVersion

- **Type:** string
- **Required:** No

#### fireflyGuid

- **Type:** string
- **Required:** No

#### isFlowAccessEnabled

- **Type:** boolean
- **Required:** No

#### latestVersion

- **Type:** string
- **Required:** No

#### masterLabel

- **Type:** string
- **Required:** No
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

#### migratedFrom

- **Type:** string
- **Required:** No

#### objectType

- **Type:** string
- **Required:** No

## WorkflowKnowledgePublish Type

WorkflowKnowledgePublish represents Salesforce Knowledge article publishing actions and information.

### Parent Type

This type extends WorkflowAction and inherits its fields.

### Version

Introduced in API version 27.0.

### Fields

#### action

- **Type:** KnowledgeWorkflowAction (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The article publishing actions available when this rule fires.
- **Possible values:**
  - **PublishAsNew** — Publishes the article as a new article.
  - **Publish** — Publishes the article as a version of a previously published article.

#### description

- **Type:** string
- **Required:** No
- **Description:** A brief article description.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label that represents the article throughout the Salesforce user interface.

#### language

- **Type:** string
- **Required:** No
- **Description:** The language of the article.

#### protected

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this component is protected (`true`) or not (`false`). Protected components can’t be linked to or referenced by components created in the installing organization.

## WorkflowOutboundMessage Type

WorkflowOutboundMessage represents an outbound message associated with a workflow rule. Outbound messages are workflow and approval actions that send the information you specify to an endpoint you designate, such as an external service. An outbound message sends the data in the specified fields in the form of a SOAP message to the endpoint. For more information, see Outbound Message Actions in Salesforce Help.

### Parent Type

This type extends WorkflowAction and inherits its fields.

### Fields

#### apiVersion

- **Type:** double
- **Required:** Yes
- **Introduced:** API version 18.0
- **Description:** Required. The API version of the outbound message. Automatically set to the current API version when the outbound message is created. Valid API versions for outbound messages are 8.0 and 18.0 or later.

This API version is used in API calls back to Salesforce using the enterprise or partner WSDLs. The `API Version` can only be modified by using Metadata API. It can’t be modified using the Salesforce user interface. If you change the `apiVersion` to a version that doesn’t support one of the `fields` configured for the outbound message, the messages fail until you update your outbound message listener to consume the updated WSDL.

To monitor the status of outbound messages, from Setup, in the Quick Find box, enter `Outbound Messages`, and then select **Outbound Messages** inSalesforce.

#### description

- **Type:** string
- **Required:** No
- **Description:** Describes the outbound message.

#### endpointUrl

- **Type:** string
- **Required:** Yes
- **Description:** Required. The endpoint URL to which the outbound message is sent.

#### fields

- **Type:** string[]
- **Required:** No
- **Description:** The named references to the fields to be sent.

#### fullName

- **Type:** string
- **Required:** No
- **Description:** Required. The developer name used as a unique identifier for API access. The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component.

#### includeSessionId

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Set if you want the Salesforce session ID included in the outbound message. Useful if you intend to make API calls and you don’t want to include a username and password.

#### integrationUser

- **Type:** string
- **Required:** Yes
- **Description:** Required. The named reference to the user under which this message is sent.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. A name for the component. Available in version API 16.0 and later.

#### protected

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this component is protected (`true`) or not (`false`). Protected components can’t be linked to or referenced by components created in the installing organization.

#### useDeadLetterQueue

- **Type:** boolean
- **Required:** No
- **Description:** This field is only available for organizations with dead letter queue permissions turned on. If set, this outbound message uses the dead letter queue if normal delivery fails.

## WorkflowRule Type

This metadata type represents a workflow rule.

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### actions

- **Type:** [WorkflowActionReference[]](#workflowactionreference-type)
- **Required:** No
- **Description:** An array of references for the actions that happen when this rule fires.

#### active

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Determines if this rule is active.

#### booleanFilter

- **Type:** string
- **Required:** No
- **Description:** For advanced criteria filter, the boolean formula. For example, `(1 AND 2) OR 3`.

#### criteriaItems

- **Type:** [FilterItem[]](./metadata-customfield.md#filteritem-type)
- **Required:** No
- **Description:** An array of the boolean criteria (conditions) under which this rule fires. Either `criteriaItems` or `formula` must be set.

#### description

- **Type:** string
- **Required:** No
- **Description:** The description of the workflow rule.

#### failedMigrationToolVersion

- **Type:** string
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** The API version in which a migration fails. Used as a reference to admins to retry the migration when the next version is released.

#### formula

- **Type:** string
- **Required:** No
- **Description:** The formula condition under which this rule first must be set, either `formula` or `criteriaItems`.

#### fullName

- **Type:** string
- **Required:** No
- **Description:** The developer name used as a unique identifier for API access. The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component.

#### triggerType

- **Type:** WorkflowTriggerTypes (enumeration of type string)
- **Required:** Yes
- **Description:** Under what conditions the trigger fires.
- **Possible values:**
  - **onAllChanges** — The workflow rule is considered on all changes.
  - **onCreateOnly** — The workflow rule is considered only on create.
  - **onCreateOrTriggeringUpdate** — The workflow rule is considered on create and triggering updates.

#### workflowTimeTriggers

- **Type:** [WorkflowTimeTrigger[]](#workflowtimetrigger-type)
- **Required:** No
- **Description:** Represents a set of Workflow actions, including Field Updates, Email Alerts, Outbound Messages, and Tasks, that executes before or after a specified interval of time.

## WorkflowSend Type

### Parent Type

This type extends WorkflowAction and inherits its fields.

### Fields

#### action

- **Type:** SendAction (enumeration of type string)
- **Required:** Yes

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

#### language

- **Type:** string
- **Required:** No

#### protected

- **Type:** boolean
- **Required:** Yes

## WorkflowTask Type

This metadata type references an assigned workflow task.

### Parent Type

This type extends WorkflowAction and inherits its fields.

### Fields

#### assignedTo

- **Type:** string
- **Required:** No
- **Description:** Specifies the user, role, or team to which the workflow rule or action is assigned. The field corresponding to the value specified here must be the same as the specified `assignedToType`.

#### assignedToType

- **Type:** ActionTaskAssignedToTypes (enumeration of type string)
- **Required:** Yes
- **Description:** Valid string values for this type are:
- **Possible values:**
  - **accountCreator** — When set, the task is assigned to the record’s account's creator.
  - **accountOwner** — When set, the task is assigned to the record’s account owner (Opportunity).
  - **accountTeam** — Same as WorkflowAlert type
  - **creator** — When set, the task is assigned to the record’s creator.
  - **opportunityTeam** — Same as WorkflowAlert type
  - **owner** — When set, the task is assigned to the record’s owner.
  - **partnerUser** — When set, the `assignedTo` field references a partner user by username.
  - **portalRole** — When set, the `assignedTo` field references a Role by role name, a portal role.
  - **role** — When set, the `assignedTo` field references a Role by role name.
  - **user** — When set, the `assignedTo` field references a User by username.

#### description

- **Type:** string
- **Required:** No
- **Description:** The description of this workflow task.

#### dueDateOffset

- **Type:** int
- **Required:** Yes
- **Description:** Required. The offset, in days, from either the trigger date, or the date specified in the (optional) `offsetFromField`. The offset can be a negative number.

#### fullName

- **Type:** string
- **Required:** No
- **Description:** Required. The developer name used as a unique identifier for API access. The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component.

#### notifyAssignee

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Set to send an email notification when the task is assigned.

#### offsetFromField

- **Type:** string
- **Required:** No
- **Description:** Optional field reference of the date field from which the `dueDate` is computed.

#### priority

- **Type:** string
- **Required:** Yes
- **Description:** Required. The priority to assign the created task.

#### protected

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this component is protected (`true`) or not (`false`). Protected components can’t be linked to or referenced by components created in the installing organization.

#### status

- **Type:** string
- **Required:** Yes
- **Description:** Required. The status to assign the created task.

#### subject

- **Type:** string
- **Required:** Yes

## WorkflowTimeTrigger Type

Represents a set of Workflow actions, including Field Updates, Email Alerts, Outbound Messages, and Tasks, that execute before or after a specified interval of time.

### Fields

#### actions

- **Type:** [WorkflowActionReference[]](#workflowactionreference-type)
- **Required:** No
- **Description:** An array of references for the actions that happen when this trigger fires.

#### offsetFromField

- **Type:** string
- **Required:** No
- **Description:** The date type field name that the time-based workflow triggers from, such as `Created Date`, `Last Modified Date`, `Rule Trigger Date`, or a custom date field on the object for which the workflow rule is defined.

#### timeLength

- **Type:** string
- **Required:** No
- **Description:** The numeric value of the time after or before the workflow triggers. A negative value represents the time length before the trigger fires. The `timeLength` is measured in either hours or days, as specified by `workflowTimeTriggerUnit`.

#### workflowTimeTriggerUnit

- **Type:** WorkflowTimeUnits (enumeration of type string)
- **Required:** Yes
- **Description:** The unit of time before or after which the time-based workflow triggers. Valid string values are:
- **Possible values:**
  - **Hours**
  - **Days**

## Declarative Metadata Sample Definition

Here’s the definition of a workflow rule.

```
<?xml version="1.0" encoding="UTF-8"?>
<Workflow xmlns="http://soap.sforce.com/2006/04/metadata">
    <alerts>
        <fullName>Another_alert</fullName>
        <description>Another alert</description>
        <protected>false</protected>
        <recipients>
            <type>accountOwner</type>
        </recipients>
        <recipients>
            <field>Contact__c</field>
            <type>contactLookup</type>
        </recipients>
        <recipients>
            <field>Email__c</field>
            <type>email</type>
        </recipients>
        <template>TestEmail/Email Test</template>
    </alerts>
    <fieldUpdates>
        <fullName>Enum_Field_Update</fullName>
        <description>Blah</description>
        <field>EnumField__c</field>
        <name>Enum Field Update</name>
        <notifyAssignee>true</notifyAssignee>
        <operation>NextValue</operation>
        <protected>false</protected>
    </fieldUpdates>
    <fieldUpdates>
        <fullName>Enum_Field_Update2</fullName>
        <description>Blah</description>
        <field>EnumField__c</field>
        <literalValue>PLX2</literalValue>
        <name>Enum Field Update2</name>
        <notifyAssignee>true</notifyAssignee>
        <operation>Literal</operation>
        <protected>false</protected>
    </fieldUpdates>
    <fieldUpdates>
        <fullName>Field_Update</fullName>
        <description>TestField update desc</description>
        <field>Name</field>
        <formula>Name &amp; &quot;Updated&quot;</formula>
        <name>Field Update</name>
        <notifyAssignee>false</notifyAssignee>
        <operation>Formula</operation>
        <protected>false</protected>
    </fieldUpdates>
    <fieldUpdates>
        <fullName>Lookup_On_Contact</fullName>
        <field>RealOwner__c</field>
        <lookupValue>admin@acme.com</lookupValue>
        <name>Lookup On Contact</name>
        <notifyAssignee>false</notifyAssignee>
        <operation>LookupValue</operation>
        <protected>false</protected>
    </fieldUpdates>
    <outboundMessages>
        <fullName>Another_Outbound_message</fullName>
        <description>Another Random outbound.</description>
        <endpointUrl>http://www.test.com</endpointUrl>
        <fields>Email__c</fields>
        <fields>Id</fields>
        <fields>Name</fields>
        <includeSessionId>true</includeSessionId>
        <integrationUser>admin@acme.com</integrationUser>
        <name>Another Outbound message</name>
        <protected>false</protected>
    </outboundMessages>
    <rules>
        <fullName>BooleanFilter</fullName>
        <active>false</active>
        <booleanFilter>1 AND 2 OR 3</booleanFilter>
        <criteriaItems>
            <field>CustomObjectForWorkflow__c.CreatedById</field>
            <operation>notEqual</operation>
        </criteriaItems>
        <criteriaItems>
            <field>CustomObjectForWorkflow__c.CreatedById</field>
            <operation>notEqual</operation>
            <value>abc</value>
        </criteriaItems>
        <criteriaItems>
            <field>CustomObjectForWorkflow__c.CreatedById</field>
            <operation>equals</operation>
            <value>xyz</value>
        </criteriaItems>
        <triggerType>onCreateOrTriggeringUpdate</triggerType>
    </rules>
    <rules>
        <fullName>Custom Rule1</fullName>
        <actions>
            <name>Another_alert</name>
            <type>Alert</type>
        </actions>
        <actions>
            <name>Enum_Field_Update2</name>
            <type>FieldUpdate</type>
        </actions>
        <actions>
            <fullName>Field_Update</name>
                <type>FieldUpdate</type>
        </actions>
        <actions>
            <name>Another_Outbound_message</name>
            <type>OutboundMessage</type>
        </actions>
        <actions>
            <name>Role_task_was_completed</name>
            <type>Task</type>
        </actions>
        <active>true</active>
        <criteriaItems>
            <field>CustomObjectForWorkflow__c.Name</field>
            <operation>startsWith</operation>
            <value>ABC</value>
        </criteriaItems>
        <description>Custom Rule1 desc</description>
        <triggerType>onCreateOrTriggeringUpdate</triggerType>
    </rules>
    <rules>
        <fullName>IsChangedFunctionRule</fullName>
        <active>true</active>
        <description>IsChangedDesc</description>
        <formula>ISCHANGED(Name)</formula>
        <triggerType>onAllChanges</triggerType>
    </rules>
    <tasks>
        <fullName>Another_task_was_completed</fullName>
        <assignedToType>owner</assignedToType>
        <description>Random Comment</description>
        <dueDateOffset>20</dueDateOffset>
        <notifyAssignee>true</notifyAssignee>
        <priority>High</priority>
        <protected>false</protected>
        <status>Completed</status>
        <subject>Another task was completed</subject>
    </tasks>
    <tasks>
        <fullName>Role_task_was_completed</fullName>
        <assignedTo>R11</assignedTo>
        <assignedToType>role</assignedToType>
        <dueDateOffset>-2</dueDateOffset>
        <notifyAssignee>true</notifyAssignee>
        <offsetFromField>CustomObjectForWorkflow__c.CreatedDate</offsetFromField>
        <priority>High</priority>
        <protected>false</protected>
        <status>Completed</status>
        <subject>Role task was completed</subject>
    </tasks>
    <tasks>
        <fullName>User_task_was_completed</fullName>
        <assignedTo>admin@acme.com</assignedTo>
        <assignedToType>user</assignedToType>
        <dueDateOffset>-2</dueDateOffset>
        <notifyAssignee>true</notifyAssignee>
        <offsetFromField>User.CreatedDate</offsetFromField>
        <priority>High</priority>
        <protected>false</protected>
        <status>Completed</status>
        <subject>User task was completed</subject>
    </tasks>
</Workflow>    
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

