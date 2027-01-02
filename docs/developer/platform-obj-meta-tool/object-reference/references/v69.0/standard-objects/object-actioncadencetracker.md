---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b86219e647c2633a220ea3f6e1d5fbdf6205a44fd3f7093bfae83ff5b2f469c
title: ActionCadenceTracker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-actioncadencetracker.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadencetracker.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e29562e6c47f157d3604619b3dd1cdfe9aa4ecb8139736a8e41a62ed3235e590
products:
  - Salesforce Platform
---

# ActionCadenceTracker

Represents an active cadence target.

An ActionCadenceTracker record is created when you add a target to a cadence. Use ActionCadenceTracker to learn about a running cadence target, including its state, current step, assigned prospect, and reason for completion.

## Version

Introduced in API version 45.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### ActionCadenceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the related ActionCadence.
- **Relationship name:** ActionCadence
- **Relationship type:** relationship
- **Refers to:** [ActionCadence](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadence.html)

### CompletionDisposition

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The target’s disposition when it exited the action cadence. This field contains a value if the target’s `State` is `Complete`. Sales reps can set this value when removing a target from a cadence.
- **Possible values:**
  - **Bad Data** — Bad Data — Some of the target’s data is incorrect or invalid.
  - **Contact Later** — Contact Later — The target asked to be contacted at a later date.
  - **Customer Connected** — Customer Connected — The sales rep contacted the target.
  - **Customer Engaged** — Customer Engaged — The target engaged with an email.
  - **Disqualified** — Disqualified — A sales rep determined that the target isn’t qualified.
  - **Duplicate** — Duplicate — The target has a duplicate lead, contact, or person account record.
  - **Meeting Booked** — Meeting Booked — The target has booked the meeting.
  - **Meeting Requested** — Meeting Requested — The target has requested for a meeting.
  - **No Response** — No Response — The target didn’t reply to any outreach.
  - **Not Interested** — Not Interested — The target stated a lack of interest.
  - **Opt Out** — Opt Out — The target has opted out.
  - **Success** — Success — the cadence outreach was successful.

### CompletionReason

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The reason that the target completed the cadence. This field contains a value if the target’s `State` is `Complete`.
- **Possible values:**
  - **AutomaticallyExited** — AutomaticallyExited — the target completed the action cadence because a global exit condition occurred. Available in API version 49.0 and later.
  - **AutomaticallyExitedDeletedStep** — AutomaticallyExitedDeletedStep — the target completed the action cadence because a deleted step caused an exit condition.
  - **AutomaticallyExitedInvalidParentStep** — AutomaticallyExitedInvalidParentStep — the target completed the action cadence because an invalid parent step caused an exit condition.
  - **AutomaticallyExitedPreviouslyExecutedStep** — AutomaticallyExitedPreviouslyExecutedStep — — the target completed the action cadence because the step was already executed. Available in API version 60.0 and later.
  - **DaisyChained** — DaisyChained — the target completed the action cadence because it’s connected to another action cadence.
  - **LeadConverted** — LeadConverted — the target completed the action cadence because the lead converted.
  - **ManuallyRemoved** — ManuallyRemoved — the target completed the action cadence because the sales rep removed it from the cadence.
  - **ManuallyRemovedNoAccess** — ManuallyRemovedNoAccess — reserved for future use.
  - **NoMoreSteps** — NoMoreSteps — the target completed the action cadence because all the action cadence steps were completed.
  - **ReviewExpired** — ReviewExpired — the target completed the action cadence because the review expired. Available in API version 66.0 and later.

### CurrentStepId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the current ActionCadenceStepTracker.
- **Relationship name:** CurrentStep
- **Relationship type:** relationship
- **Refers to:** [ActionCadenceStepTracker](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadencesteptracker.html)

### DaisyChainIteration

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of this action cadence in a sequence of linked action cadences followed by this target. This value starts at 1 with the initial action cadence. A target can follow a sequence of up to 10 linked action cadences.

### ErrorMessage

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If an error occurs while this target is being completed, this field contains the error message.

### ExitGlobalRuleId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** If a global exit condition occurs, a target completes. One example of a global exit condition is an email returned because of an invalid address. If the target completed because a global exit condition occurred, this field contains the ID of the ActionCadenceRule record that evaluated as `true`.
- **Relationship name:** ExitGlobalRule
- **Relationship type:** relationship
- **Refers to:** [ActionCadenceRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadencerule.html)

### IsTrackerActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 50.0
- **Description:** Indicates whether the action cadence target is active `(true)` or not `(false)`. The default value is `false`. An action cadence target is active if the state is `Running`, `Paused`, `Processing`, or `Initializing`. Only active targets count against the org limit of 150,000 trackers.
- **Default value:** false

### LastCompletedStepId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the last completed ActionCadenceStepTracker.
- **Relationship name:** LastCompletedStep
- **Relationship type:** relationship
- **Refers to:** [ActionCadenceStepTracker](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadencesteptracker.html)

### RelatedToAttributionType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 51.0
- **Description:** Defines when the cadence is related to an opportunity or invoice.
- **Possible values:**
  - **Activation** — Activation — Attribute the opportunity to the cadence when the opportunity is created.
  - **Collected** — Collected — Attribute the value to the cadence after payment for the invoice is collected.
  - **Collection Advancement** — Collection Advancement — Attribute the value to the cadence when the invoice is out for collection.
  - **Maturation** — Maturation — Attribute the opportunity to the cadence only when the opportunity stage advances.

### RelatedToId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The ID of the related opportunity if there’s one.

This is a polymorphic relationship field.
- **Relationship name:** RelatedTo
- **Relationship type:** polymorphic
- **Refers to:** FtestUser, [Invoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoice.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### ScheduledResumeDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The date and time when the action cadence tracker is going to resume after it’s paused or on a wait step.

### State

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The state of the current action cadence tracker.
- **Possible values:**
  - **Complete** — Complete
  - **Error** — Error
  - **Initializing** — Initializing
  - **Paused** — Paused
  - **Processing** — Processing — Salesforce is working on changing the state of this action cadence tracker. We recommend that you filter out steps that have this state from your dashboards.
  - **Running** — Running

### TargetId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the target that is assigned to this action cadence.
- **Relationship name:** Target
- **Relationship type:** polymorphic
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

## Usage

Use ActionCadenceTracker to see what targets are currently assigned to an active action cadence.

```
select TargetId from ActionCadenceTracker where ActionCadenceId=<Id of the action cadence> and State= "Running" 
```

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ActionCadenceTrackerChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

- [ActionCadenceTrackerOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ActionCadenceTrackerShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

