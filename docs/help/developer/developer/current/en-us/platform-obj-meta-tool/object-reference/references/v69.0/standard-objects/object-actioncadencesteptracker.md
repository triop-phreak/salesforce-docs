---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bd98df4dfaf06f7632a4c7596cb32f161596ee4c4d74f099f47f75c24253f51
title: ActionCadenceStepTracker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-actioncadencesteptracker.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadencesteptracker.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 834ace083be5c49ec3f4e1f65a6e3be43b378c2d84491b8d7414d3a2b99d981a
products:
  - Salesforce Platform
---

# ActionCadenceStepTracker

Represents a step in an active cadence for a specific cadence target.

An ActionCadenceStepTracker record is created when a target moves to a new step in a cadence. Use ActionCadenceStepTracker to find information such as the step's current state, the reason it completed, and its type.

## Version

Introduced in API version 45.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### ActionCadenceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the ActionCadence that is related to the ActionCadenceStep.

This field is a relationship field.
- **Relationship name:** ActionCadence
- **Relationship type:** relationship
- **Refers to:** [ActionCadence](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadence.html)

### ActionCadenceName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the related ActionCadence object.

### ActionCadenceStepId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ActionCadenceStepTracker is the runtime version of an ActionCadenceStep. This field contains the ID of the related ActionCadenceStep.

This field is a relationship field.
- **Relationship name:** ActionCadenceStep
- **Relationship type:** relationship
- **Refers to:** [ActionCadenceStep](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadencestep.html)

### ActionCadenceTrackerId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the related ActionCadenceTracker.

This field is a relationship field.
- **Relationship name:** ActionCadenceTracker
- **Relationship type:** masterdetail
- **Refers to:** [ActionCadenceTracker](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadencetracker.html)

### ActionTakenDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** The date and time that the action described in this step was taken.

### BotSessionIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0

### BranchIterationCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The number of times a target has entered a specific branch within the cadence.

### Channel

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0
- **Description:** The communication medium used for this step in an active cadence.
- **Possible values:**
  - **Email** — Email

### CompletedById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 50.0
- **Description:** The user ID of the sales rep who completed this step. A step can be assigned to several users before it’s completed.

This field is a relationship field.
- **Relationship name:** CompletedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### CompletionDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date this step completed. A step is completed either when the action is taken, or the step is skipped.

### CompletionReason

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The reason that this step completed:
- **Possible values:**
  - **AutomaticallyCompleted** — AutomaticallyCompleted — The sales rep successfully completed this step and moved to the next one. Salesforce automatically marks this step as completed.
  - **AutomaticallyExited** — AutomaticallyExited — The step exited because a global exit condition occurred. This value is available in API version 49.0 and later.
  - **ManuallyCompleted** — ManuallyCompleted — The sales rep manually marked this step as completed.
  - **ManuallySkipped** — ManuallySkipped — The sales rep skipped this step.

### DueDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Some steps have a due date to indicate when they must be completed. If this step has been assigned a due date, this field contains the date and time it is due.

### ErrorCode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 53.0
- **Description:** Possible values are: AUTO_EMAIL_DAILY_LIMIT_REACHED AUTO_EMAIL_ORG_SETTING_OFF AUTO_LIST_MQ_MAX_RETRIES_FAILED BCC_NOT_ALLOWED_IF_BCC_COMPLIANCE_ENABLED EAC_CONFIG_EMAIL_CAPTURE_OFF —Available in API version 66.0 and later. EAC_CONFIG_IS_NOT_ACTIVE —Available in API version 66.0 and later. EAC_CONFIG_LIMITED_CAPTURE —Available in API version 66.0 and later. EAC_GLOBAL_DATA_SOURCE_ERROR —EAC data source error EMAIL_ORG_SETTING_OFF EXCHANGE_MAX_MAILBOX_SIZE —Max Exchange mailbox size reached EXCHANGE_SEND_AS_DENIED FETCH_EMAIL_THREAD_FAILED FIX_WITH_RECONNECT —Data connection failed FROM_ADDRESS_FIELD_IS_ENCRYPTED —FromAddress field is encrypted GOOGLE_MAIL_SERVICE_NOT_ENABLED —Gmail service not enabled INITIAL_OUTREACH_ACCOUNT_DEACTIVATED —Available in API version 66.0 and later. INSUFFICIENT_ACCESS_ON_TARGET —Available in API version 67.0 and later. INVALID_DRAFT —Invalid email draft INVALID_FROM_ADDRESS INVALID_TARGET_EMAIL INVALID_TEMPLATE_ID INVALID_USER_EMAIL MAIL_PROVIDER_RATE_LIMIT_REACHED —Email provider rate limit reached MALFORMED_QUERY MAX_OUT_EMAIL_THREAD_RETRY MAX_OUT_LLMG_RETRY NON_EMAIL_UNKNOWN_ERROR —Unknown error NO_ACTIVE_ASDR_AGENT NO_ATTACHMENT_ACCESS NO_CONTENT_VERSION_ACCESS NO_LIST_EMAIL_PERMISSION NO_TARGET_ACCESS NO_TOS_SIQ ORG_WIDE_AUTO_EMAIL_LIMIT_REACHED ORG_WIDE_DAILY_EMAIL_LIMIT_REACHED OTHER_REQ_FIELD_MISSING —Other required field missing PARDOT_MERGE_FIELD_RENDERING_ERROR POST_SEND_EXCEPTION RETRIES_MAX_EXCEEDED —Maximum retries exceeded REVIEW_CRITERIA_FLOW_EXECUTION_FAILED —Available in API version 67.0 and later. RETRY_LATER SCHEDULED_EMAIL_FAILED —Unknown error SENDER_MAILBOX_NOT_FOUND SHARE_LIMIT_EXCEEDED SOBO_MEETING_LINK_GENERATION_FAIL — Send as Seller (in Agentforce Lead Nurturing) can’t generate a meeting link. SOBO_QNA_NO_ANSWER — Send as Seller (in Agentforce Lead Nurturing) can’t answer the prospect’s question. Available in API version 66.0 and later. STORAGE_LIMIT_EXCEEDED —Available in API version 66.0 and later. TARGET_DO_NOT_CONTACT_ON —Target has Do Not Contact on TARGET_EMAIL_BOUNCED TARGET_EMAIL_EMPTY TARGET_HAS_INVALID_ID TARGET_HAS_OPT_OUT_EMAIL TEMPLATE_DELETED TEMPLATE_EMPTY —Email subject or body missing TEMPLATE_HAS_INVALID_MERGE_FIELD TEMPLATE_IS_INACTIVE TEMPLATE_MERGE_FIELD_RENDERING_ERROR TEMPLATE_NOT_PUBLIC —No access to template TEMPLATE_TOO_LARGE UNAUTHORIZED_EMAIL_DOMAIN —Available in API version 66.0 and later. UNKNOWN —Email unknown error USER_HAS_LOST_HVS_ACCESS USER_IS_INACTIVE USER_NOT_IN_EAC_CONFIG —Available in API version 66.0 and later.
- **Possible values:**
  - **AUTO_EMAIL_DAILY_LIMIT_REACHED** — AUTO_EMAIL_DAILY_LIMIT_REACHED
  - **AUTO_EMAIL_ORG_SETTING_OFF** — AUTO_EMAIL_ORG_SETTING_OFF
  - **AUTO_LIST_MQ_MAX_RETRIES_FAILED** — AUTO_LIST_MQ_MAX_RETRIES_FAILED
  - **BCC_NOT_ALLOWED_IF_BCC_COMPLIANCE_ENABLED** — BCC_NOT_ALLOWED_IF_BCC_COMPLIANCE_ENABLED
  - **EAC_CONFIG_EMAIL_CAPTURE_OFF** — EAC_CONFIG_EMAIL_CAPTURE_OFF — Available in API version 66.0 and later.
  - **EAC_CONFIG_IS_NOT_ACTIVE** — EAC_CONFIG_IS_NOT_ACTIVE — Available in API version 66.0 and later.
  - **EAC_CONFIG_LIMITED_CAPTURE** — EAC_CONFIG_LIMITED_CAPTURE — Available in API version 66.0 and later.
  - **EAC_GLOBAL_DATA_SOURCE_ERROR** — EAC_GLOBAL_DATA_SOURCE_ERROR — EAC data source error
  - **EMAIL_ORG_SETTING_OFF** — EMAIL_ORG_SETTING_OFF
  - **EXCHANGE_MAX_MAILBOX_SIZE** — EXCHANGE_MAX_MAILBOX_SIZE — Max Exchange mailbox size reached
  - **EXCHANGE_SEND_AS_DENIED** — EXCHANGE_SEND_AS_DENIED
  - **FETCH_EMAIL_THREAD_FAILED** — FETCH_EMAIL_THREAD_FAILED
  - **FIX_WITH_RECONNECT** — FIX_WITH_RECONNECT — Data connection failed
  - **FROM_ADDRESS_FIELD_IS_ENCRYPTED** — FROM_ADDRESS_FIELD_IS_ENCRYPTED — FromAddress field is encrypted
  - **GOOGLE_MAIL_SERVICE_NOT_ENABLED** — GOOGLE_MAIL_SERVICE_NOT_ENABLED — Gmail service not enabled
  - **INITIAL_OUTREACH_ACCOUNT_DEACTIVATED** — INITIAL_OUTREACH_ACCOUNT_DEACTIVATED — Available in API version 66.0 and later.
  - **INSUFFICIENT_ACCESS_ON_TARGET** — INSUFFICIENT_ACCESS_ON_TARGET — Available in API version 67.0 and later.
  - **INVALID_DRAFT** — INVALID_DRAFT — Invalid email draft
  - **INVALID_FROM_ADDRESS** — INVALID_FROM_ADDRESS
  - **INVALID_TARGET_EMAIL** — INVALID_TARGET_EMAIL
  - **INVALID_TEMPLATE_ID** — INVALID_TEMPLATE_ID
  - **INVALID_USER_EMAIL** — INVALID_USER_EMAIL
  - **MAIL_PROVIDER_RATE_LIMIT_REACHED** — MAIL_PROVIDER_RATE_LIMIT_REACHED — Email provider rate limit reached
  - **MALFORMED_QUERY** — MALFORMED_QUERY
  - **MAX_OUT_EMAIL_THREAD_RETRY** — MAX_OUT_EMAIL_THREAD_RETRY
  - **MAX_OUT_LLMG_RETRY** — MAX_OUT_LLMG_RETRY
  - **NON_EMAIL_UNKNOWN_ERROR** — NON_EMAIL_UNKNOWN_ERROR — Unknown error
  - **NO_ACTIVE_ASDR_AGENT** — NO_ACTIVE_ASDR_AGENT
  - **NO_ATTACHMENT_ACCESS** — NO_ATTACHMENT_ACCESS
  - **NO_CONTENT_VERSION_ACCESS** — NO_CONTENT_VERSION_ACCESS
  - **NO_LIST_EMAIL_PERMISSION** — NO_LIST_EMAIL_PERMISSION
  - **NO_TARGET_ACCESS** — NO_TARGET_ACCESS
  - **NO_TOS_SIQ** — NO_TOS_SIQ
  - **ORG_WIDE_AUTO_EMAIL_LIMIT_REACHED** — ORG_WIDE_AUTO_EMAIL_LIMIT_REACHED
  - **ORG_WIDE_DAILY_EMAIL_LIMIT_REACHED** — ORG_WIDE_DAILY_EMAIL_LIMIT_REACHED
  - **OTHER_REQ_FIELD_MISSING** — OTHER_REQ_FIELD_MISSING — Other required field missing
  - **PARDOT_MERGE_FIELD_RENDERING_ERROR** — PARDOT_MERGE_FIELD_RENDERING_ERROR
  - **POST_SEND_EXCEPTION** — POST_SEND_EXCEPTION
  - **RETRIES_MAX_EXCEEDED** — RETRIES_MAX_EXCEEDED — Maximum retries exceeded
  - **REVIEW_CRITERIA_FLOW_EXECUTION_FAILED** — REVIEW_CRITERIA_FLOW_EXECUTION_FAILED — Available in API version 67.0 and later.
  - **RETRY_LATER** — RETRY_LATER
  - **SCHEDULED_EMAIL_FAILED** — SCHEDULED_EMAIL_FAILED — Unknown error
  - **SENDER_MAILBOX_NOT_FOUND** — SENDER_MAILBOX_NOT_FOUND
  - **SHARE_LIMIT_EXCEEDED** — SHARE_LIMIT_EXCEEDED
  - **SOBO_MEETING_LINK_GENERATION_FAIL** — SOBO_MEETING_LINK_GENERATION_FAIL — Send as Seller (in Agentforce Lead Nurturing) can’t generate a meeting link. Available in API version 66.0 and later.
  - **SOBO_QNA_NO_ANSWER** — SOBO_QNA_NO_ANSWER — Send as Seller (in Agentforce Lead Nurturing) can’t answer the prospect’s question. Available in API version 66.0 and later.
  - **STORAGE_LIMIT_EXCEEDED** — STORAGE_LIMIT_EXCEEDED — Available in API version 66.0 and later.
  - **TARGET_DO_NOT_CONTACT_ON** — TARGET_DO_NOT_CONTACT_ON — Target has Do Not Contact on
  - **TARGET_EMAIL_BOUNCED** — TARGET_EMAIL_BOUNCED
  - **TARGET_EMAIL_EMPTY** — TARGET_EMAIL_EMPTY
  - **TARGET_HAS_INVALID_ID** — TARGET_HAS_INVALID_ID
  - **TARGET_HAS_OPT_OUT_EMAIL** — TARGET_HAS_OPT_OUT_EMAIL
  - **TEMPLATE_DELETED** — TEMPLATE_DELETED
  - **TEMPLATE_EMPTY** — TEMPLATE_EMPTY — Email subject or body missing
  - **TEMPLATE_HAS_INVALID_MERGE_FIELD** — TEMPLATE_HAS_INVALID_MERGE_FIELD
  - **TEMPLATE_IS_INACTIVE** — TEMPLATE_IS_INACTIVE
  - **TEMPLATE_MERGE_FIELD_RENDERING_ERROR** — TEMPLATE_MERGE_FIELD_RENDERING_ERROR
  - **TEMPLATE_NOT_PUBLIC** — TEMPLATE_NOT_PUBLIC — No access to template
  - **TEMPLATE_TOO_LARGE** — TEMPLATE_TOO_LARGE
  - **UNAUTHORIZED_EMAIL_DOMAIN** — UNAUTHORIZED_EMAIL_DOMAIN — Available in API version 66.0 and later.
  - **UNKNOWN** — UNKNOWN — Email unknown error
  - **USER_HAS_LOST_HVS_ACCESS** — USER_HAS_LOST_HVS_ACCESS
  - **USER_IS_INACTIVE** — USER_IS_INACTIVE
  - **USER_NOT_IN_EAC_CONFIG** — USER_NOT_IN_EAC_CONFIG — Available in API version 66.0 and later.

### GoToStepIterationCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** The number of times the action cadence step tracker was created for the same step in a cadence.

### IsActionTaken

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 47.0
- **Description:** `true` if the sales rep completed an action during this step, such as making a phone call, otherwise `false`.

The default value is `false`.

This field is a calculated field.
- **Default value:** false

### MessageType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0
- **Description:** The type of messaging channel for this step.
- **Possible values:**
  - **Text** — Text — SMS Message

### NumberOfManualRetries

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0

### ReviewCriteriaFlowStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 66.0
- **Description:** The execution status of the flow run to evaluate if a review is required for an email.
- **Possible values:**
  - **Failed** — Failed
  - **NotExecuted** — NotExecuted
  - **Success** — Success

### ReviewDisposition

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 66.0
- **Description:** Determines what happens to an email when review before send is enabled and the review time duration has expired.
- **Possible values:**
  - **CancelOutreach** — CancelOutreach
  - **SendAnyway** — SendAnyway

### ScheduledStartDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** The date and time when the step starts.

### SecondsOverdue

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** If this step has a due date that has passed, this field contains the number of seconds that has elapsed since the due date. Once a sales rep takes action on the cadence step, the value of this field is the number of seconds elapsed between the due date and the time the action was taken.

This field is a calculated field.

### State

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The current state of this step.
- **Possible values:**
  - **Active** — Active — The current step that the sales rep is performing. There can only be one active step for a given target.
  - **Approved** — Approved — The step is approved. Available in API version 66.0 and later.
  - **Cancelled** — Cancelled — The sales rep canceled the step. Salesforce doesn’t run any canceled steps.
  - **Completed** — Completed — This step is finished. Either the work in the step completed, or the step was skipped.
  - **Error** — Error — An error occurred while executing this step.
  - **ExpiredApproved** — ExpiredApproved — The approval for this step has expired. Available in API version 67.0 and later.
  - **InProgress** — InProgress — The sales rep has started the step, but it isn’t yet completed.
  - **NeedsReview** — NeedsReview — The step needs a review. Available in API version 66.0 and later.
  - **Paused** — Paused — The sales rep paused the step.
  - **Queued** — Queued — Used for automated email steps. The email step has started but the email is waiting in the queue to be sent.
  - **Scheduled** — Scheduled — Used for email steps. An email can be scheduled to be sent later.

### StepTitle

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the related step.

### StepType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of step to execute.
- **Possible values:**
  - **AutoSendAnEmail** — AutoSendAnEmail
  - **Branch** — Branch
  - **Copilot** — Copilot
  - **CreateTask** — CreateTask
  - **DaisyChain** — DaisyChain
  - **LinkedInConnection** — LinkedInConnection
  - **LinkedInMail** — LinkedInMail
  - **ListenerBranch** — ListenerBranch
  - **MakeACall** — MakeACall
  - **PlatformScreenFlow** — PlatformScreenFlow
  - **Root** — Root
  - **SendAMessage** — SendAMessage
  - **SendAnEmail** — SendAnEmail
  - **SubRoot** — SubRoot
  - **Terminal** — Terminal
  - **Wait** — Wait

### TargetId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the prospect that is assigned to this cadence.

This field is a polymorphic relationship field.
- **Relationship name:** Target
- **Relationship type:** polymorphic
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### WasEverPaused

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 50.0
- **Description:** Indicates whether the sales rep had ever paused this step (`true`), or not (`false`).
- **Default value:** false

## Usage

List all the steps that this prospect has completed in a given cadence:

```
select StepTitle from ActionCadenceStepTracker where TargetID = <target ID> 
          and ActionCadenceId=<action cadence id> and StepType="Completed" 
```

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ActionCadenceStepTrackerChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

