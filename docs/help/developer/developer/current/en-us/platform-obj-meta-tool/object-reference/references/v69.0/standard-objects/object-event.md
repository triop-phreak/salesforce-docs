---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61668bc4c17f74dbe3b9ba030572449cc86f3ca128ef2df73f7249e57c758cc6
title: Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-event.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fbd66bca9b4651c5fba5159acc6c4fd8b0b6f652dfa450b6c5cafc76dc21113
products:
  - Salesforce Platform
---
# Event

Represents an event in the calendar. In the user interface, event and task records are collectively referred to as activities.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Represents the ID of the related account. The `AccountId` is determined as follows.

If the value of `WhatId` is any of the following objects, then Salesforce uses that object’s `AccountId`.

- Account
- Opportunity
- Contract
- Custom object that’s a child of Account

If the value of the `WhatId` field is any other object, and the value of the `WhoId` field is a contact object, then Salesforce uses that contact’s `AccountId`. If your org uses Shared Activities, Salesforce uses the `AccountId` of the primary contact.

Otherwise, Salesforce sets the value of the `AccountId` field to `null`.

For information on IDs, see ID Field Type.

This is a relationship field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ActionCadenceStepTrackerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Relationship name:** ActionCadenceStepTracker
- **Relationship type:** relationship
- **Refers to:** [ActionCadenceStepTracker](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadencesteptracker.html)

### ActivityDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Contains the event’s due date if the `IsAllDayEvent` flag is set to `true`. Doesn’t contain the event’s latest due date if the `IsAllDayEvent` flag is set to `false`. When `IsAllDayEvent` flag is set to `true`, use `ActivityDateTime` or `StartDateTime`. This field is a date field with a timestamp that’s always set to midnight in the Coordinated Universal Time (UTC) time zone. Don’t attempt to alter the timestamp to account for time zone differences. Label is **Due Date Only**.

This field is required in API versions 12.0 and earlier if the `IsAllDayEvent` flag is set to `true`.

The value for this field and `StartDateTime` must match, or one of them must be `null`.

### ActivityDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Contains the event’s due date if the `IsAllDayEvent` flag is set to `false`. The time portion of this field is always transferred in the Coordinated Universal Time (UTC) time zone. Translate the time portion to or from a local time zone for the user or the application, as appropriate. Label is **Due Date Time**.

This field is required in API versions 12.0 and earlier if the `IsAllDayEvent` flag is set to `false`.

The value for this field and `StartDateTime` must match, or one of them must be `null`.

### ActivityRecurrence2ExceptionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 44.0
- **Relationship name:** ActivityRecurrence2Exception
- **Relationship type:** relationship
- **Refers to:** ActivityRecurrence2Exception

### ActivityRecurrence2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 44.0
- **Relationship name:** ActivityRecurrence2
- **Relationship type:** relationship
- **Refers to:** ActivityRecurrence2

### ClientGuid

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 20.0
- **Description:** The client globally unique identifier identifies the external API client used to create the event. Label is **Client GUID**.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Contains a text description of the event. Limit: 32,000 characters.

### DurationInMinutes

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Contains the event length, in minutes. Even though this field represents a temporal value, it’s an integer type—not a Date/Time type.

Required in API versions 12.0 and earlier if `IsAllDayEvent` is false.

In API versions 13.0 and later, this field is optional, depending on the following:

- If `IsAllDayEvent` is true, you can supply a value for either `DurationInMinutes` or `EndDateTime`. Supplying values in both fields is allowed if the values add up to the same amount of time. If both fields are `null`, the duration defaults to one day.
- If `IsAllDayEvent` is false, a value must be supplied for either `DurationInMinutes` or `EndDateTime`. Supplying values in both fields is allowed if the values add up to the same amount of time.

If the multiday event feature is enabled, then API versions 13.0 and later support values greater than 1440 for the `DurationInMinutes` field. API versions 12.0 and earlier can’t access event objects whose `DurationInMinutes` is greater than 1440. For more information, see [**Multiday Events**](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.md).

Depending on your API version, errors with the `DurationInMinutes` and `EndDateTime` fields may appear in different places.

- Versions 38.0 and before—Errors always appear in the `DurationInMinutes` field.
- Versions 39.0 and later—If there’s no value for the `DurationInMinutes` field, errors appear in the `EndDateTime` field. Otherwise, they appear in the `DurationInMinutes` field.

### Email

- **Type:** email
- **Properties:** Filter, Group, Nillable, Sort

### EndDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 46.0
- **Description:** Read-only. This field supplies the date value that appears in the EndDateTime field. This field is a date field with a timestamp that is always set to midnight in the Coordinated Universal Time (UTC) time zone.

### EndDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 13.0
- **Description:** The time portion of this field is always transferred in the Coordinated Universal Time (UTC) time zone. Translate the time portion to or from a local time zone for the user or the application, as appropriate.

This field is optional, depending on the following:

- If `IsAllDayEvent` is true, you can supply a value for either `DurationInMinutes` or `EndDateTime`. Supplying values in both fields is allowed if the values add up to the same amount of time. If both fields are `null`, the duration defaults to one day.
- If `IsAllDayEvent` is false, a value must be supplied for either `DurationInMinutes` or `EndDateTime`. Supplying values in both fields is allowed if the values add up to the same amount of time.

Depending on your API version, errors with the `DurationInMinutes` and `EndDateTime` fields may appear in different places.

- Versions 38.0 and before—Errors always appear in the `DurationInMinutes` field.
- Versions 39.0 and later—If there’s no value for the `DurationInMinutes` field, errors appear in the `EndDateTime` field. Otherwise, they appear in the `DurationInMinutes` field.

### EventSubtype

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 35.0
- **Description:** Provides standard subtypes to facilitate creating and searching for events. This field isn’t updateable.

### GroupEventType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 18.0
- **Description:** Read-only.

The
- **Possible values:**
  - **0** — 0 — An event with no invitees.
  - **1** — 1 — An event with invitees.
  - **2** — 2 — An event created when a user requests a meeting with a contact, lead, or person account using the Salesforce user interface. When the user confirms the meeting, the proposed event becomes a group event. You can’t create, edit, or delete proposed events in the API. This value is no longer used in API version 41.0 and later.
  - **3** — 3 — An event representing a template for a series recurrence pattern in Lightning Experience. You can't view, create, edit, or delete these events in the API.

### IsAllDayEvent

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the `ActivityDate` field (`true`) or the `ActivityDateTime` field (`false`) is used to define the date or time of the event. Label is **All-Day Event**. See also [`DurationInMinutes`](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.md) and [`EndDateTime`](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.md).
- **Default value:** false

### IsArchived

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 8.0
- **Description:** Indicates whether the event has been archived.
- **Default value:** false

### IsChild

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the event is a child of another event (`true`) or not (`false`).

For a child event, you can update `IsReminderSet` and `ReminderDateTime` only. You can query and delete a child event. If the objects related to the child event are different from those objects related to the parent event (this difference is possible if you use API version 25.0 or earlier) and one of the objects related to the child event is deleted, the objects related to the parent event are updated to ensure data integrity.
- **Default value:** false

### IsClientManaged

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 20.0
- **Description:** Indicates whether the event is managed by an external client. If the value of this field is false, the event isn’t owned or managed by an external client, and Salesforce can be used to update it. If the value is true, Salesforce can be used to change only noncritical fields on the event. Label is **Is Client Managed**.
- **Default value:** false

### IsException

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 19.0
- **Default value:** false

### IsGroupEvent

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the event is a group event—that is, whether it has invitees (`true`) or not (`false`).
- **Default value:** false

### IsPrivate

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether users other than the creator of the event can (`false`) or can’t (`true`) see the event details when viewing the event user’s calendar. However, users with the View All Data or Modify All Data permission can see private events in reports and searches, or when viewing other users’ calendars. Private events can’t be associated with opportunities, accounts, cases, campaigns, contracts, leads, or contacts. Label is **Private**.
- **Default value:** false

### IsRecurrence

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 7.0
- **Description:** Indicates whether a Salesforce Classic event is scheduled to repeat itself (`true`) or only occurs one time (`false`). This field is read-only when updating records, but not when creating them. If this field value is `true`, then `RecurrenceEndDateOnly`, `RecurrenceStartDateTime`, `RecurrenceType`, and any recurrence fields associated with the given recurrence type must be populated. Label is **Create recurring series of events**.
- **Default value:** false

### IsRecurrence2

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 44.0
- **Description:** Read-only. Indicates whether a Lightning Experience event is scheduled to repeat (`true`) or only occurs one time (`false)`. If this field value is true, then `Recurrence2PatternText` and `Recurrence2PatternVersion` must be populated. Label is **Repeat**.
- **Default value:** false

### IsRecurrence2Exception

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 44.0
- **Description:** Indicates whether an individual event in a series is different from the other events in the series, making it an exception. Changes made to the series aren’t made to an event that is an exception.

Read-only in API version 66 and earlier.
- **Default value:** false

### IsRecurrence2Exclusion

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 44.0
- **Description:** Read-only. Indicates when updates to a Lightning Experience event series recurrence pattern have been made, but affect future event occurrences only. For past event occurrences, `IsRecurrence2Exclusion` is set to `true`, excluding past occurrences from the series recurrence pattern.
- **Default value:** false

### IsReminderSet

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 8.0
- **Description:** Indicates whether the activity is a reminder (`true`) or not (`false`).

To set `IsReminderSet` to `true`, the `ReminderDateTime` field must contain a valid date and time to trigger the reminder.
- **Default value:** false

### IsVisibleInSelfService

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether an event associated with an object can be viewed in the Customer Portal (`true`) or not (`false`). If your org has enabled digital experiences, events marked `IsVisibleInSelfService` are visible to any external user in the Experience Cloud site, as long as the user has access to the record the event was created on. This field is available when

- Customer Portal or partner portal is enabled

OR

- Digital experiences is enabled and you have Customer Portal or partner portal licenses
- **Default value:** false

### Location

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Contains the location of the event.

### MeetingUrl

- **Type:** url
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 68.0

### OriginalInstanceDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 19.0

### Phone

- **Type:** phone
- **Properties:** Filter, Group, Nillable, Sort

### Recurrence2PatternStartDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 44.0
- **Description:** Read-only. Indicates the date and time when the Lightning Experience event series begins. The time portion of this field is always transferred in the Coordinated Universal Time (UTC) time zone. Translate the time portion to or from a local time zone for the user or the application, as appropriate.

### Recurrence2PatternText

- **Type:** textarea
- **Properties:** Create, Nillable
- **Introduced:** API version 44.0
- **Description:** The RRULE that describes the recurrence pattern for Lightning Experience event series. Supports a subset of the RFC 5545 standard for internet calendaring and scheduling. See the Event Series section in this topic for usage examples. This field has a maximum length of 512 characters.

This field is available in API version 44.0 and later, and has the `Create` property in API version 52.0 and later.

### Recurrence2PatternTimeZone

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 44.0
- **Description:** Indicates the time zone in which the Lightning Experience event series was created or updated. This field uses standard Java TimeZone IDs. For example, America/Los_Angeles.

### Recurrence2PatternVersion

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 44.0
- **Description:** For internal use only.

### RecurrenceActivityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 7.0
- **Description:** Read-only. Not required on create. Contains the ID of the main record of the Salesforce Classic recurring event. Subsequent occurrences have the same value in this field.
- **Relationship name:** RecurrenceActivity
- **Relationship type:** relationship
- **Refers to:** [Event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.html)

### RecurrenceDayOfMonth

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 7.0
- **Description:** Indicates the day of the month on which the event repeats.

### RecurrenceDayOfWeekMask

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 7.0
- **Description:** Indicates the day or days of the week on which the Salesforce Classic recurring event repeats. This field contains a bitmask. The values are as follows:

- Sunday = `1`
- Monday = `2`
- Tuesday = `4`
- Wednesday = `8`
- Thursday = `16`
- Friday = `32`
- Saturday = `64`

Multiple days are represented as the sum of their numerical values. For example, Tuesday and Thursday = 4 + 16 = 20.

### RecurrenceEndDateOnly

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 7.0
- **Description:** Indicates the last date on which the event repeats. For multiday Salesforce Classic recurring events, this date is the day on which the last occurrence starts. This field is a date field with a timestamp that is always set to midnight in the Coordinated Universal Time (UTC) time zone. Don’t attempt to alter the timestamp to account for time zone differences.

### RecurrenceInstance

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 7.0
- **Description:** Indicates the frequency of the Salesforce Classic event’s recurrence. For example, `2nd` or `3rd`.

### RecurrenceInterval

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 7.0
- **Description:** Indicates the interval between Salesforce Classic recurring events.

### RecurrenceMonthOfYear

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 7.0
- **Description:** Indicates the month in which the Salesforce Classic recurring event repeats.

### RecurrenceStartDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 7.0
- **Description:** Indicates the date and time when the Salesforce Classic recurring event begins. The value must precede the `RecurrenceEndDateOnly`. The time portion of this field is always transferred in the Coordinated Universal Time (UTC) time zone. Translate the time portion to or from a local time zone for the user or the application, as appropriate.

### RecurrenceTimeZoneSidKey

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 7.0
- **Description:** Indicates the time zone associated with a Salesforce Classic recurring event. For example, “UTC-8:00” for Pacific Standard Time.

### RecurrenceType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 7.0
- **Description:** Indicates how often the Salesforce Classic event repeats. For example, daily, weekly, or every nth month (where “nth” is defined in `RecurrenceInstance`).

### ReminderDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 8.0
- **Description:** Represents the time when the reminder is scheduled to fire, if `IsReminderSet` is set to `true`. If `IsReminderSet` is set to `false`, then the user may have deselected the reminder checkbox in the Salesforce user interface, or the reminder has already fired at the time indicated by the value.

### ShowAs

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Indicates how this event appears when another user views the calendar: Busy, Out of Office, or Free. Label is **Show Time As**.

### StartDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 13.0
- **Description:** Indicates the start date and time of the event. Available in versions 13.0 and later.

If the Event `IsAllDayEvent` flag is set to true (indicating that it’s an all-day Event), then the event start date information is contained in the `StartDateTime` field. The time portion of this field is always transferred in the Coordinated Universal Time (UTC) time zone. Translate the time portion to or from a local time zone for the user or the application, as appropriate.

If the Event `IsAllDayEvent` flag is set to false (indicating that it isn’t an all-day event), then the event start date information is contained in the `StartDateTime` field. The time portion is always transferred in the Coordinated Universal Time (UTC) time zone. You need to translate the time portion to or from a local time zone for the user or the application, as appropriate.

If this field has a value, then `ActivityDate` and `ActivityDateTime` must either be `null` or match the value of this field.

### Subject

- **Type:** combobox
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The subject line of the event, such as Call, Email, or Meeting. Limit: 255 characters.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Indicates the event type, such as Call, Email, or Meeting.

### WhatCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 25.0
- **Description:** Available if your organization has enabled Shared Activities. Represents the count of related EventRelations pertaining to the `WhatId`. The count of the `WhatId` must be `1` or less.

### WhatId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The `WhatId` represents nonhuman objects such as accounts, opportunities, campaigns, cases, or custom objects. `WhatId`s are polymorphic. Polymorphic means a `WhatId` is equivalent to the ID of a related object. The label is `Related To ID`.

This is a polymorphic relationship field.
- **Relationship name:** What
- **Relationship type:** polymorphic
- **Refers to:** AcadTermEnrlPolicyRuleLog, AcademicCredential, AcademicInterest, AcademicOrder, AcademicSession, AcademicTerm, AcademicTermEnrollment, AcademicTermPolicyRule, AcademicTermRegstrnTimeline, AcademicYear, [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), AccountAccountRelation, AccountBillingAccount, AccountFinancialSummary, AccountForecast, AccountLeadTime, [AccountPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplan.html), [AccountPlanObjective](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplanobjective.html), AccountPlanObjectiveCategory, [AccountPlanObjectiveMeasure](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplanobjectivemeasure.html), AccountPlanParticipant, AccountPlanRelaObjAnalysis, AccountPlanRelationship, AccountPlanStakeholder, AccountPlanStkhldrProduct, AccountProductCategoryClsfn, AccountServicePreference, AccountingPeriod, Accreditation, AcctMgrTarget, AcctPlanPtcpStakeholder, ActionPlanStatusPeriod, ActionPlanTemplateAssignment, ActionVisibility, ActionableEventOrchestration, ActionableEventSubtype, ActionableEventType, ActivityPlan, ActivityTiming, AdAvailabilityDimensions, AdAvailabilityJob, AdAvailabilityViewConfig, AdAvailableTargetSegment, AdAvailableTargetSegmentValue, AdBuyServerAccount, AdCreativeSizeType, AdDemographicCode, AdDigitalAvailability, AdLinearAvailability, AdOpportunity, AdOpportunityLineItem, AdOpportunityObjective, AdOpportunityTargetValue, AdOrderItem, AdOrderItemAdSpaceSpec, AdOrderItemCreativeSizeType, AdOrderItemDeliveryFrequency, AdOrderItemDeliverySchedule, AdOrderItemPrintIssue, AdOrderItemUnitsSplit, AdOrderLineAdTarget, AdOrderLineHiatus, AdOrderLineTargetExpression, AdOrderLineTargetValue, AdPageLayoutType, AdProductDefaultTargetCategory, AdProductDefaultTargetValue, AdProductTargetCategory, AdQuote, AdQuoteLine, AdQuoteLineAdSpaceSpec, AdQuoteLineAdTarget, AdQuoteLineCreativeSizeType, AdQuoteLineDeliveryFrequency, AdQuoteLineDeliverySchedule, AdQuoteLineHiatus, AdQuoteLinePrintIssue, AdQuoteLineTargetExpression, AdQuoteLineTargetValue, AdQuoteLineUnitsSplit, AdQuoteLinearMetrics, AdQuoteMediaTypeProperty, AdServer, AdServerAccount, AdServerAccountContact, AdServerUser, AdSpace, AdSpaceCapacity, AdSpaceCapacityAllocation, AdSpaceCreativeSizeType, AdSpaceGroupMember, AdSpaceSpecProduct, AdSpaceSpecification, AdSpecMediaPrintIssue, AdTargetCategSgmtAdSrvr, AdTargetCategory, AdTargetCategorySegment, AdTargetSegmentValAdSrvr, AdTargetSegmentValue, AdTargetTemplate, AdTargetTemplateValue, AdUsage, AdUsageSummary, AdvAccountForecastFact, AdvAcctForecastSetPartner, AdvAcctForecastSetUse, AdvTherapyFieldOptOverride, AdverseEventAction, AdverseEventCause, AdverseEventContribFactor, AdverseEventEntry, AdverseEventOutcome, AdverseEventParty, AdverseEventSupportInfo, AdverseEvntResultingEffect, AiVisitRecommendRequest, AiVisitRecommendation, AiVisitTaskRcmd, AiVisitTaskRcmdRequest, AirTravelEmssnFctr, AirTravelEnrgyUse, AllergyIntolerance, AnnualEmssnInventory, AnnualEmssnInventoryExtension, AnnualEmssnRdctnTarget, AntiCorruptionInitSum, AppAlert, AppAlertTerritory, AppAlertUserResponse, AppFormProdtFinclAccount, AppFormProductCollateral, Applicant, ApplicantApplicantRelation, ApplicationActionItem, ApplicationCase, ApplicationDecision, ApplicationForm, ApplicationFormEvalPtcp, ApplicationFormEvalSection, ApplicationFormEvaluation, ApplicationFormProduct, ApplicationFormProductDev, ApplicationFormProductFee, ApplicationFormProductProposal, ApplicationFormRelatedCode, ApplicationFormRelation, ApplicationFormSellerItem, [ApplicationFormTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-applicationformtemplate.html), ApplicationFormTerm, ApplicationRecommendation, ApplicationRecommender, ApplicationRenderMethod, ApplicationReview, ApplicationSectionDefinition, ApplicationStageDefinition, ApplicationTimeline, ApplnActnItemDocChecklistItem, ApplnRenderMethodAssignment, ApplnStageSectionDefinition, AppointmentCategory, AppointmentInvitation, AppointmentReason, Appraisal, AppraisalAdjustment, AppraisalItem, AppraisalItemAddOn, AppraisalItemProviderVal, [ApprovalSubmission](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-approvalsubmission.html), [ApprovalSubmissionDetail](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-approvalsubmissiondetail.html), [ApprovalWorkItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-approvalworkitem.html), [ApprovalWorkItemCondition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-approvalworkitemcondition.html), [ApprovalWorkItemCriteria](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-approvalworkitemcriteria.html), [ApptBundleAggrDurDnscale](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundleaggrdurdnscale.html), [ApptBundleAggrPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundleaggrpolicy.html), [ApptBundleConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundleconfig.html), [ApptBundlePolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlepolicy.html), [ApptBundlePolicySvcTerr](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlepolicysvcterr.html), [ApptBundlePropagatePolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlepropagatepolicy.html), [ApptBundleRestrictPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlerestrictpolicy.html), [ApptBundleSortPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlesortpolicy.html), AsmtIndDefExt, AsmtQstnMaterialityTpc, AsmtQstnRespRecommendation, Assessment, AssessmentDefinition, AssessmentEnvelope, AssessmentEnvelopeItem, AssessmentIndicatorDefinition, AssessmentQstnVerChoice2, AssessmentQuestion, AssessmentQuestionAssignment, AssessmentQuestionResponse, AssessmentQuestionSet, AssessmentQuestionSourceDoc, AssessmentQuestionVerChoice, AssessmentQuestionVersion, AssessmentReason, AssessmentSignature, AssessmentTask, AssessmentTaskContentDocument, AssessmentTaskDefinition, AssessmentTaskOrder, [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html), AssetAccountParticipant, AssetActionSrcPriceAdjustment, AssetCase, AssetContactParticipant, AssetDataSharingParticipant, [AssetDepreciation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetdepreciation.html), [AssetDowntimePeriod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetdowntimeperiod.html), AssetMilestone, [AssetRelationship](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetrelationship.html), AssetServiceRequest, AssetTimeSheet, AssetTitle, AssetTitleParty, AssetType, [AssetWarranty](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetwarranty.html), [AssignedResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assignedresource.html), Assortment, AssortmentProduct, AssortmentSpec, AttrPicklistExcludedValue, AttributeAdjustmentCondition, AttributeBasedAdjRule, AttributeBasedAdjustment, AttributeCategory, AttributeCategoryAttribute, [AttributeDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attributedefinition.html), [AttributePicklist](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attributepicklist.html), [AttributePicklistValue](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attributepicklistvalue.html), AuthApplicationAsset, AuthApplicationPlace, AuthLocationAccessSchedule, AuthorNote, AuthorizedInsuranceLine, Award, BalanceAdjustmentRequest, Banker, Benefit, BenefitAsgntProviderLoc, BenefitAssignment, BenefitAssignmentAsset, BenefitDisbursement, BenefitDisbursementAdj, BenefitItemCode, BenefitPrvdSearchableFld, BenefitSchedule, BenefitScheduleAssignment, BenefitSession, BenefitSpecialty, BillingAccount, BillingAccountContact, BindingObjUsageRsrcPlcy, BindingObjectCustomExt, BindingObjectRateAdjustment, BindingObjectRateCardEntry, BiodiversitySummary, BldgEnrgyIntensity, BldgEnrgyIntensityVal, BldgSizeCategory, BnftAsgntBnftItemCode, BoardCertification, BranchUnit, BranchUnitBusinessMember, BranchUnitCustomer, BrokerOfRecord, [Budget](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budget.html), BudgetAllocation, [BudgetCategory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budgetcategory.html), [BudgetCategoryValue](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budgetcategoryvalue.html), [BudgetParticipant](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budgetparticipant.html), [BudgetPeriod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budgetperiod.html), BudgetProduct, BudgetTerritory, BundleBasedAdjustment, BundledCareFeeAgreement, BusOperProcParticipant, BusOperProcRegClVer, BusRegAuthTypeDependency, BusRegAuthorizationType, BusinessLicense, BusinessLicenseApplication, BusinessLicenseCodeSet, BusinessLicenseProduct, BusinessMilestone, BusinessOperationsProcess, BusinessProfile, BusinessType, [BuyerAccount](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyeraccount.html), [BuyerGroupPricebook](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyergrouppricebook.html), CalculationMatrix, CalculationMatrixVersion, [CalculationProcedure](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calculationprocedure.html), [CalculationProcedureVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calculationprocedureversion.html), [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), CampaignMemberExtension, CapitationCareFeeAgreement, CareBarrier, CareBarrierDeterminant, CareBarrierType, CareBenefitVerifyRequest, CareDeterminant, CareDeterminantType, CareDiagnosis, CareEpisode, CareEpisodeDetail, CareFacilityBed, CareFeeScheduleItem, CareGap, CareGapCriteriaResult, CareInterventionType, CareMetricTarget, CareObservation, CareObservationComponent, CarePgmEnrleeStatusPeriod, CarePgmEnrolleeWkOrdStep, CarePgmEnrolleeWorkOrder, CarePgmEnrollmentEvalRslt, CarePgmProvHealthcareProvider, CarePgmTeamMbrRolePeriod, CarePlan, CarePlanActivity, CarePlanActivityDetail, CarePlanDetail, CarePlanTemplate, CarePlanTemplateBenefit, CarePlanTemplateGoal, CarePlanTemplateProblem, CarePractnFacilityAppt, CarePreauth, CarePreauthItem, CareProcessingError, CareProgram, CareProgramAssistance, CareProgramCampaign, CareProgramDetail, CareProgramEligibilityRule, CareProgramEnrollee, CareProgramEnrolleeProduct, CareProgramEnrollmentCard, CareProgramGoal, CareProgramProduct, CareProgramProvider, CareProgramSite, CareProgramSiteContract, CareProgramStatusPeriod, CareProgramTeamMember, CareProviderAdverseAction, CareProviderFacilitySpecialty, CareProviderSearchableField, CareRegisteredDevice, CareRequest, CareRequestDrug, CareRequestExchangeInfo, CareRequestExtension, CareRequestItem, CareRequestReviewer, CareRequestSupportingCntnt, CareService, CareServiceVisit, CareServiceVisitPlan, CareSiteIstgrSearchableFld, CareSpecialty, CareSpecialtyTaxonomy, CareTaxonomy, CareTeam, [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), CaseEpisode, CaseFileProcessExecution, CaseGeneratedSummary, [CaseParticipant](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-caseparticipant.html), CaseProceeding, CaseProceedingComplaint, CaseProceedingInfraction, CaseProceedingParticipant, CaseProceedingResult, CaseProgram, CaseRelatedSubject, CaseTeamMemberProgram, CaseTroubleTicket, CategorizedCareFeeAgreement, [ChangeRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequest.html), ChangeRequestConflict, [ChannelProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-channelprogram.html), [ChannelProgramLevel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-channelprogramlevel.html), Claim, ClaimCase, ClaimCovPaymentAdjustment, ClaimCovReserveAdjustment, ClaimCoverage, ClaimCoveragePaymentDetail, ClaimCoverageReserveDetail, ClaimItem, ClaimItemRelatedObject, ClaimParticipant, ClaimPaymentSummary, ClaimPayoutPlan, ClaimRecovery, ClaimTeamMember, CleanEnergyProject, ClimateChgEmssnFincSummary, ClimateChgRiskOppSummary, ClinicalAlert, ClinicalDetectedIssue, ClinicalDetectedIssueDetail, ClinicalEncounter, ClinicalEncounterDiagnosis, ClinicalEncounterFacility, ClinicalEncounterIdentifier, ClinicalEncounterProvider, ClinicalEncounterReason, ClinicalEncounterSvcRequest, ClinicalMeasure, ClinicalMeasureCriteria, ClinicalMeasureCriteriaGrp, ClinicalServiceRequest, ClinicalServiceRequestDetail, CmplControlParticipant, CmplCtrlVerTestExecution, CmplPolicyParticipant, CmplValidationProcdVer, CmplValidationProcedure, CmplVldProcdParticipant, CodeSetRelationship, CollectionPlan, CollectionPlanItem, CollectionPlanReason, [CommSubscriptionConsent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commsubscriptionconsent.html), [CommissionSchedule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commissionschedule.html), [CommissionScheduleAssignment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commissionscheduleassignment.html), CommissionStatement, CommissionStatementLineItem, CompPlcyCommsRecipient, CompPlcyCommsResponse, Competency, CompetencyRelatedObject, CompiledProduct, [ComplaintCase](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-complaintcase.html), [ComplaintParticipant](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-complaintparticipant.html), ComplianceControl, ComplianceControlVersion, CompliancePlcyClauseVersion, CompliancePolicy, CompliancePolicyClause, CompliancePolicyComms, CompliancePolicyVersion, ComplianceRisk, ComplianceRiskEvaluation, ComplianceStatementDef, ComplianceTest, CondIntrctnHlthRskAdjFctr, ConstituentRole, ContactContactRelation, ContactEncounter, ContactEncounterParticipant, ContactPointBestContactTime, ContactPointSocial, ContactProfile, [ContactRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactrequest.html), ContentLink, ContentSource, [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html), ContractDocVerContentDoc, ContractDocVersionSection, ContractDocumentVersion, ContractGroupPlan, ContractGroupPlanGroupClass, [ContractLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contractlineitem.html), ContractPaymentAgreement, CostBook, CostBookEntry, CostCenter, [Coupon](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-coupon.html), CourseCreditTransferAppln, CourseEquivalency, CourseOffering, CourseOfferingParticipant, CourseOfferingPtcpResult, CourseOfferingRelationship, CourseOfferingRgstrTimeline, CourseOfferingSchedule, CourseOfferingScheduleTmpl, CourseOfrPtcpActvtyGrd, CourseOfrgRubricCriterion, CoverageBenefit, CoverageBenefitItem, CoverageBenefitItemLimit, CoverageType, CrbnCreditAlloc, CrbnCreditAllocItem, CrbnCreditDistribution, CrbnCreditProject, CrbnEmssnScopeAlloc, CrbnEmssnScopeAllocVal, [CreditMemo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemo.html), CustodyChainEntry, CustodyItem, CustodyItemRelation, CustodyItemRgltyCodeVio, CustodyVerfcTypeOverride, CustomEntityDataTemplate, CustomerProperty, DataQueryWorkspace, [DealIndirectPartner](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dealindirectpartner.html), DebitMemo, [DelegatedAccount](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-delegatedaccount.html), [DeliveryEstimationSetup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-deliveryestimationsetup.html), DeliveryTask, [DepreciationPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-depreciationplan.html), Deviation, [DevopsActivityLog](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsactivitylog.html), [DevopsEnvDeployment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsenvdeployment.html), [DevopsEnvDeploymentMbr](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsenvdeploymentmbr.html), [DevopsEnvironment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsenvironment.html), [DevopsPipeline](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipeline.html), [DevopsPipelineEnvironment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelineenvironment.html), [DevopsPipelineStage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelinestage.html), [DevopsPipelnStgProm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelnstgprom.html), [DevopsPipelnStgPromWkItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelnstgpromwkitem.html), [DevopsProject](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsproject.html), DevopsProjectEnvironment, [DevopsProjectPipeline](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsprojectpipeline.html), [DevopsRequestInfo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsrequestinfo.html), DiagnosticSummary, DiagnosticSummaryDetail, DifferentialShift, DigitalSignatureRequest, DigitalVerfSetupDetail, DigitalVerification, DigitalVerificationSetup, Disclosure, DisclsReportingPeriod, DiseaseDefinition, DiseaseDefinitionCondition, DiseaseDefinitionCriteria, DiseaseInvestigation, DiseaseInvestigationCase, DiseaseOutbreak, Dispute, DisputeItem, DisputeItemArbitration, DisputeItemMerchantAlert, DistributorAuthorization, DivrsEquityInclSum, DocChkItemValidatedTarget, DocClauseSetAsmtQstn, DocTemplateSectionCondition, [DocumentChecklistItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-documentchecklistitem.html), DocumentClause, DocumentClauseSet, DocumentDecisionRequirement, DocumentEnvelope, DocumentExtractionRqstStep, [DocumentRecipient](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-documentrecipient.html), DocumentTemplate, DocumentTemplateContentDoc, DocumentTemplateSection, DocumentTemplateToken, DonorGiftConcept, DonorGiftConceptOpportunity, DonorGiftSummary, EconomicPerformanceSum, EducCharReqAssignment, EducCharReqRelationship, EducCharRequirement, EducCharacteristicAssignment, EducCharacteristicType, EducInstSearchableProfile, EducInstitutionOffering, EducationalCharacteristic, EducationalInfoRequest, ElectrLifecyclEmssnFctrSet, ElectricityEmssnFctrSet, EmissionsActivity, EmissionsAllocation, EmissionsForecastFact, EmpBenefitSummary, [Employee](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-employee.html), EmployeeDemographicSum, EmployeeDevelopmentSum, Employment, EmploymentCompensationSummary, EmploymentOffer, EmploymentOfferVettingEval, EmssnRdctnCommitment, EmssnReductionTarget, EnergyAttrCertCredit, EnergyAttrCertPurchase, EnergyAttrCreditDstr, EnergyServiceAgreement, EnergyServiceAgreementItem, EngagementAttendee, EngagementInteraction, EngagementTopic, EnrollmentEligibilityCriteria, [Entitlement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-entitlement.html), EnvironmentalRisk, EstimatedExpense, EventMgmtFairMarketValue, EventMgmtResourceRequest, EventMgmtSvcSpclzn, EventMgmtSvcSpclznTier, EventPlan, EventPlanBudget, EventPlanItem, EventPlanParticipant, EventPlanProduct, EventPlanSubject, EventPlanSvcSpclzn, EventPlanTerritory, Examination, [Expense](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expense.html), ExpenseParticipant, [ExpenseReport](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expensereport.html), [ExpenseReportEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expensereportentry.html), ExpenseType, Expert, ExpertEventMgmtSvcSpclzn, ExpertSubject, ExpressionSet, ExpressionSetVersion, ExternalAssessmentDefinition, ExternalLearning, ExternalLearningPtcpResult, ExtlPtcpRsltLrnrPgmRqmt, FinAssetPortfolioTgtAlloc, FinancialAccount, FinancialAccountAddress, FinancialAccountBalance, FinancialAccountFee, FinancialAccountMilestone, FinancialAccountParticipant, FinancialAccountParty, FinancialAccountStatement, FinancialAccountTransaction, FinancialDeal, FinancialDealAsset, FinancialDealBid, FinancialDealInteraction, FinancialDealParty, FinancialDealProduct, FinancialGoal, FinancialSecurity, FinclAcctPtyFinclAsset, FinclDealInteractionSummary, Fleet, FleetAsset, FleetParticipant, FlowOrchestrationInstRelaObj, Formulary, FormularyItem, FrgtHaulingEmssnFctr, FrgtHaulingEnrgyUse, FtestAccountChild, FtestChild, FtestGrandChild, FtestMain, [FulfillmentOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfillmentorder.html), FulfillmentStep, FulfillmentStepDefinition, [FulfmtRoutgCriteria](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfmtroutgcriteria.html), [FulfmtRoutgCriteriaActnVar](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfmtroutgcriteriaactnvar.html), [FulfmtRoutgCriteriaCond](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfmtroutgcriteriacond.html), [FulfmtRoutgCriteriaGrp](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfmtroutgcriteriagrp.html), [FulfmtRoutgCriteriaGrpVer](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfmtroutgcriteriagrpver.html), FulfmtRoutgSpec, FulfmtRoutgSpecLocation, FulfmtRoutgSpecProduct, FundTransferRequest, FundingAward, FundingAwardAmendment, FundingAwardParticipant, FundingAwardRequirement, FundingAwardRqmtSection, FundingDisbursement, FundingOppParticipant, FundingOpportunity, GeneralLedgerAccount, GeneralLedgerAcctAsgntRule, GeneratedDocument, GeneratedDocumentSection, GeneratedWaste, GenericVisitTask, GenericVisitTaskContext, [GeolocationBasedAction](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-geolocationbasedaction.html), GiftActuarialEntry, GiftAgreement, GiftBatch, GiftCmtChangeAttrLog, GiftCommitment, GiftCommitmentSchedule, GiftDefaultDesignation, GiftDefaultSoftCredit, GiftDesignation, GiftEntry, GiftRefund, GiftSoftCredit, GiftStewardship, GiftStewardshipActivity, GiftTransaction, GiftTransactionDesignation, GiftTribute, GiftValueForecast, GnrcVstKeyPerformanceInd, GnrcVstTaskContextRelation, [Goal](https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-goal.html), GoalAssignment, GoalAssignmentDetail, GoalDefinition, GoalDefinitionProduct, GoodsReceivedNote, GoodsReceivedNoteItem, GovtFinancialAsstSum, GroundTravelEmssnFctr, GroundTravelEnrgyUse, GroupCensus, GroupCensusMember, GroupCensusMemberPlan, GroupClass, GroupClassContribution, GrpCensusGrpClassSummary, HealthCondition, HealthConditionDetail, HealthRiskEvalDetail, HealthRiskEvalOutcome, HealthRiskEvaluation, HealthcareFacility, HealthcareFacilityNetwork, HealthcarePayerNetwork, HealthcarePractitionerFacility, HealthcareProvider, HealthcareProviderNpi, HealthcareProviderService, HealthcareProviderSpecialty, HealthcareProviderTaxonomy, HealthcareServiceDetail, HierCondHlthRskAdjFctr, HlthCareProvTreatedCondition, HotelStayEmssnFctr, HotelStayEnrgyUse, ITSrvcsConfigItemRela, ITSrvcsConfiguredItem, ITSrvcsIncdRelaCnfigItm, IdentityDocument, [Image](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-image.html), ImpactRiskOpportunity, ImpactRiskOpportunityScore, ImpactRiskOpportunityTopic, ImpcRiskOppAssessment, ImpcRiskOppAssessmentTopic, InStoreLocation, [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html), IndexRate, IndividualApplication, [IndividualApplicationItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individualapplicationitem.html), IndividualApplicationTask, IndividualApplicationTaskItem, IndividualApplnParticipant, IndvApplicationTaskParticipant, InflationRate, InfoAuthorizationRequest, InfoLibraryExternalDocument, InformationVerification, Inquiry, InquiryQuestion, InquiryQuestionAnswer, InsBnftEligDefinition, InsContributionPlnGroupCls, InsContributionPlnLineItem, InsPlcyLimit, InsPlcyLimitTracking, InsPolicyAssetRelatedObj, InsPolicyBenefitEligibility, InsPolicyBillingInfo, InsPolicyCoverageBenefit, InsPolicyCoverageNetwork, InsPolicyCvrRelatedObj, InsPolicyPtcpRelatedObj, InsPolicyRelatedObject, InsPolicyTransactionDetail, InsProductClauseVariableMap, InspectionAssessmentInd, InspectionType, InsuranceAsyncBulkRecordDetail, InsuranceAsyncBulkRequest, InsuranceAsyncBulkRequestItem, InsuranceClaimAsset, InsuranceClause, InsuranceContract, InsuranceContributionPlan, InsurancePolicy, InsurancePolicyAsset, InsurancePolicyCoverage, InsurancePolicyMemberAsset, InsurancePolicyParticipant, InsurancePolicyProductClause, InsurancePolicySurcharge, InsurancePolicyTeamMember, InsurancePolicyTransaction, InsuranceProductClause, InsuranceProfile, InsuranceRatePlan, InsuranceRatePlanCommission, InsuranceRatePlanLineItem, IntakeFormSection, IntakeFormSectionPtcp, IntegrationJobRun, IntegrationProviderDcsnRqmt, IntegrationProviderExecution, Interaction, InteractionAttendee, InteractionRelatedAccount, InteractionSumDiscussedAccount, InteractionSummary, InteropTopic, InteropTopicDetail, InteropTopicFilter, InteropTopicNtfcnResource, InteropTopicSubcrFilter, InteropTopicSubcrParameter, InteropTopicSubscription, InteropTopicSubscriptionDtl, InteropTopicTriggerCriteria, InventoryCntSerializedProdt, InventoryCountPlan, InventoryCountProductItem, InventoryReplenishmentPolicy, [Invoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoice.html), [InvoiceDocument](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoicedocument.html), InvolvementGroup, InvolvementGroupMember, IssuedCard, JobExpenseType, JobPosition, JobPositionAssignment, JobPositionPayGrade, JobPositionQualification, JobPositionShift, JobPstnRecruitmentRqs, LaborUnion, [LandingPage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-landingpage.html), LandingPageContent, LeadLineItem, LeadPreferredSeller, LearnerPathway, LearnerPathwayItem, LearnerProfile, LearnerProgram, LearnerProgramRequirement, LearnerProgramRqmtProgress, Learning, LearningAchievement, LearningCourse, LearningEquivalency, LearningEquivalencyLearning, LearningEqvAchvMapping, LearningFoundationItem, LearningOutcomeItem, LearningPathwayTemplate, LearningPathwayTemplateItem, LearningPathwayTmplPgmPlan, LearningProgram, LearningProgramPlan, LearningProgramPlanRqmt, LearningRule, [LegalEntity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-legalentity.html), LegalEntyAccountingPeriod, LifeSciAcctGrpAssignment, LifeSciDocTemplateVersion, LifeSciEmailTemplate, LifeSciEmailTmplFragment, LifeSciEmailTmplRelaFrgmt, LifeSciEmailTmplSnapshot, LifeScienceDocument, LifeScienceDocumentTemplate, LifeScienceEmail, [ListEmail](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listemail.html), [LiveAgentSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-liveagentsession.html), [LiveChatTranscript](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechattranscript.html), LoanApplicant, LoanApplicantAddress, LoanApplicantDeclaration, LoanApplicantEmployment, LoanApplicantIncome, LoanApplicationAsset, LoanApplicationFinancial, LoanApplicationLiability, LoanApplicationProperty, LoanApplicationTitleHolder, [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html), [LocationShippingCarrierMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-locationshippingcarriermethod.html), [LocationWaitlistedParty](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-locationwaitlistedparty.html), LoyaltyMembershipLifecycle, LoyaltyPgmGroupMbrRlnsp, LoyaltyPgmPartnerCurrency, LoyaltyPgmPartnerPromotion, LoyaltyPgmPtnrPrepaidPack, LoyaltyProgram, LoyaltyProgramMbrPromotion, LoyaltyProgramMember, LoyaltyProgramMemberCase, [MaintenanceAsset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-maintenanceasset.html), [MaintenancePlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-maintenanceplan.html), ManagedCareProgramPrfm, ManufacturingProgram, [MarketingForm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingform.html), [MarketingLink](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketinglink.html), MarketingLinkContent, MaterialityAssessment, MaterialityMatrixScore, MaterialityStakeholder, MaterialityStkhldrCatg, MaterialityTopic, MaterialityTopicDocClauseSet, MaterialityTopicQstn, MaterialityTopicReference, MedReconRecommendation, MedReconStmtRecommendation, MedTherapyStmtReviewIssue, MediaChannel, MediaContentTitle, MediaPrintIssue, MediaTitleAvailAttribute, MediaTitleAvailability, MediaTitleReleaseDate, MediaTitleRevenue, MedicalInsight, MedicalInsightAccount, MedicalInsightGoalDef, MedicalInsightProduct, MedicationAdministration, MedicationAdministrationDtl, MedicationDispense, MedicationReconciliation, MedicationRequest, MedicationStatement, MedicationStatementDetail, MedicationTherapyReview, MedicationTherapyStmtReview, MedicinalIngredient, MemberPlan, MemberPlanCarePlan, MemberPlanMedicationStmt, MentoringProfile, MergeRequest, [Metric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-metric.html), MfgProgramCpntFrcstFact, MfgProgramForecastFact, MfgProgramVariantFrcstFact, MngEvent, MngEventBudget, MngEventParticipant, MngEventProduct, MngEventPtcpDiscrepancy, MngEventResource, MngEventResourcePreference, MngEventRsrcPtcpRequest, MngEventSession, MngEventSessionParticipant, MngEventSuplProdtAsgnPtcp, MngEventSupplierProduct, MngEventTerritory, MngEventType, MonthlyUsageTrkgDataGap, MultipartyInfoAuthRequest, ObjectStateActionDefinition, ObjectStateDefinition, ObjectStateTransition, ObjectStateTransitionAction, ObjectStateValue, Obligation, Occupation, OccupationGroup, Offer, OfferListEmail, OfferProduct, OfferProductCategory, OmniAssessmentTask, OmniProcessAsmtQuestionVer, OmniProcessOmniAsmtTask, OmniScriptSavedSession, OnbrdDataObjGrpRecVld, OnbrdDataObjGrpRecVldCalc, [OperatingHoursHoliday](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-operatinghoursholiday.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), OpportunityLineItemRecipient, OpportunityLineItemSchdActual, OpportunityPreferredSeller, [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html), OrderItemUsageRsrcGrant, OrderItemUsageRsrcPlcy, [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html), OrderUseRsrcChosenPolicy, OrgIncidentSummary, OrgPaymentPracSummary, OtherComponentTask, OtherEmssnFctrSet, OtherEmssnFctrSetItem, OthrLifecyclEmssnFctrSet, OthrLifecyclEmssnFctrSetItem, OutreachSourceCode, OutreachSummary, OvertimeApprover, OvertimeType, [PartnerFundAllocation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnerfundallocation.html), [PartnerFundClaim](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnerfundclaim.html), [PartnerFundRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnerfundrequest.html), [PartnerMarketingBudget](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnermarketingbudget.html), PartnerStagedData, PartnerUnsoldInvLedger, PartnerUnsoldInventory, PartyAppointmentRequest, PartyBusinessRegion, PartyCategory, PartyCertifiedCapacity, [PartyConsent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partyconsent.html), PartyCreditPrflFinclAcct, PartyCreditProfile, PartyCreditProfileAlert, PartyCreditProfileFldVld, PartyCreditProfileInquiry, PartyExpense, PartyExpenseFldVld, PartyFinancialAsset, PartyFinancialAssetLien, PartyFinancialAssetRela, PartyFinancialAssetTerm, PartyFinancialLiability, PartyFinclAssetAddlOwner, PartyFinclAstFldVld, PartyFinclLiabAddlBrwr, PartyFinclLiabFldVld, PartyIdentityVerfFldVld, PartyIdentityVerification, PartyIdentityVerificationStep, PartyIncome, PartyIncomeFldVld, PartyPhilanthropicAssessment, PartyPhilanthropicIndicator, PartyPhilanthropicMilestone, PartyPhilanthropicOccurrence, PartyPhilanthropicRsrchPrfl, PartyPrflAddrFldVld, PartyPrflFldVld, PartyProfile, PartyProfileAddress, PartyProfileRisk, PartyProfileRiskFldVld, PartyPublication, PartyRelationshipGroup, PartyRoleRelation, PartySchedulePreference, PartyScreeningStep, PartyScreeningSummary, PartyScrnSumFldVld, PatientImmunization, PatientImmunizationProtocol, PatientMedicalProcedure, PatientMedicalProcedureDetail, PayGrade, PayGradeStep, PayGradeStepLocation, PayGroup, PayPeriod, PayType, PaymentCart, PaymentCartItem, PaymentInstrument, [PaymentLink](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentlink.html), PaymentMandate, PaymentRequest, PaymentRequestLine, PcmtEmssnFctrSet, PcmtEmssnFctrSetItem, PercentileBsdCareFeeAgreement, PersonAcademicCredential, PersonAffinity, PersonCompetency, PersonDisability, PersonEducation, PersonEmpFldVld, PersonEmployment, PersonExamination, PersonLifeEvent, PersonLocationAvailability, PersonTrait, PetitionType, PetitionableOutcome, PgmRebateTypBnftMapping, [PickTicket](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pickticket.html), [PickTicketAssignment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pickticketassignment.html), PlanBenefit, PlanBenefitItem, PlannedGift, PlannedGiftAnnuityRate, PlannedGiftPerformance, PltnImpactRiskOppSummary, Polygon, Position, PositionBenefit, PositionPayGrade, PositionQualification, PreliminaryApplicationRef, Presentation, PresentationClickStrmEntry, PresentationContent, PresentationForum, PresentationLinkedPage, PresentationPage, PresentationPageProduct, PresentationPartyAccess, PreventiveCareAgreement, PriceAdjustmentProductRule, [PriceAdjustmentSchedule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-priceadjustmentschedule.html), [PriceAdjustmentTier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-priceadjustmenttier.html), PriceBookAcademicInterval, PriceBookEntryDerivedPrice, PriceBookPriceGuidance, PriceBookRateCard, [PriceProtectExecLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-priceprotectexeclineitem.html), [PriceProtectionExecution](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-priceprotectionexecution.html), [PriceProtectionTerm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-priceprotectionterm.html), PriceRevisionPolicy, PricingAdjBatchJob, PricingAdjBatchJobLog, PricingApiExecution, PricingProcedureResolution, PricingProcessExecution, PriorLearningEvaluation, [PrivacyHold](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-privacyhold.html), [PrivacyHoldReason](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-privacyholdreason.html), [PrivacyRTBFRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-privacyrtbfrequest.html), [PrivacyRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-privacyrequest.html), [Problem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-problem.html), ProblemDefRelationship, ProblemDefinition, ProblemGoalDefinition, [ProcessException](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-processexception.html), ProdtAttrMappedScope, ProdtAttrScope, ProdtDecompEnrchVarMap, ProdtSvcCmpnDefPtnrInv, ProdtSvcCmpnDefRelaCausalItm, ProdtSvcCmpnGrpDefCausalItm, ProdtSvcCmpnGrpDefPtnr, ProdtSvcCmpnPreferredPartner, ProdtSvcCmpnWorkType, Producer, [ProducerCommission](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-producercommission.html), ProducerPolicyAssignment, ProducerRelationship, ProducerSplitArngLineItem, ProducerSplitArrangement, ProducerSplitAssignment, ProducerSplitRoleAssignment, [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html), ProductAttributeDefinition, ProductAvlSvcCatalogItem, [ProductCatalog](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcatalog.html), ProductCategoryAttribute, ProductCategoryServiceProcess, ProductClassification, ProductClassificationAttr, [ProductComponentGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcomponentgroup.html), ProductComponentGrpOverride, ProductConfigurationRule, [ProductConsumed](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productconsumed.html), ProductCoverage, [ProductDetectedPriceChange](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productdetectedpricechange.html), ProductEmissionsFactor, ProductFaultCode, ProductFee, [ProductItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productitem.html), ProductItemAddlTrxn, ProductLaborCode, ProductListRate, ProductOverridePathItem, ProductPriceHistoryLog, ProductPriceRange, ProductRampSegment, ProductRelComponentOverride, ProductRelatedMaterial, [ProductRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequest.html), [ProductRequestLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequestlineitem.html), ProductRqmtSpec, ProductRqmtSpecItem, ProductRqmtSpecVersion, [ProductSellingModel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productsellingmodel.html), [ProductServiceCampaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productservicecampaign.html), [ProductServiceCampaignItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productservicecampaignitem.html), ProductSurcharge, ProductSvcCampaignDef, ProductSvcCampaignGrpDef, ProductSvcCmpnDefProdtBtch, [ProductTransfer](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-producttransfer.html), ProductUsageResourcePolicy, Program, ProgramApplnFormTemplate, ProgramCohort, ProgramCohortMember, ProgramEnrlEligibilityCrit, ProgramEnrollment, ProgramInitiative, ProgramInitiativeEnrl, [ProgramProduct](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-programproduct.html), ProgramRebateTypEligibility, ProgramRebateTypPayoutSrc, [ProgramRebateType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-programrebatetype.html), ProgramRebateTypeBenefit, ProgramRebateTypeFilter, ProgramRebateTypePayout, ProgramRebateTypeProduct, ProgramRebateTypeReference, ProgramRecommendationRule, ProgramTermApplnTimeline, [Promotion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotion.html), PromotionChannel, PromotionLimit, PromotionLimitUsage, [PromotionMarketSegment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotionmarketsegment.html), PromotionPresentation, PromotionProduct, PromotionProductCategory, [PromotionQualifier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotionqualifier.html), [PromotionSegment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotionsegment.html), [PromotionSegmentBuyerGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotionsegmentbuyergroup.html), [PromotionSegmentSalesStore](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotionsegmentsalesstore.html), [PromotionTarget](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotiontarget.html), [PromotionTier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotiontier.html), ProviderAcctProductInfo, ProviderAcctTerritoryInfo, ProviderActivityGoal, ProviderActivityGoalLimit, ProviderActivityGoalMeasure, ProviderActvtyPlanAdjusment, ProviderAffiliation, ProviderAffiliationProduct, ProviderNetworkContract, ProviderNetworkTier, ProviderOffering, ProviderSampleLimit, ProviderSmplLmtTmplAssignment, ProviderVisit, ProviderVisitDtlProductMsg, ProviderVisitMarketingItem, ProviderVisitProdDetailing, ProviderVisitProdDiscussion, ProviderVisitRqstSample, PrstCntntUsageSummary, PrvdAccountTerritorySummary, PrvdActvtyGoalMeasureProdt, PrvdActvtyPlanAdjProdt, PrvdEngmtComplianceCycle, PrvdVstSmplLmtDiscrepancy, PrvdVstSmplLmtTransaction, PtnrInvItmRecon, PtnrInvItmReconTrace, PtnrInvRecon, PtyCrPrflFinclAcctActvty, PtyFinclAstAddOwnrFldVld, PtyFinclAstLienFldVld, PtyFinclLiabAddBrwrFldVld, [PublicComplaint](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-publiccomplaint.html), PublicProgram, PulseCheck, PulseCheckTemplate, PurchaseOrder, PurchaseOrderItem, [PurchaseQuantityRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-purchasequantityrule.html), PurchaserPlan, PurchaserPlanCareProgram, QuotLineItmUsageRsrcPlcy, QuotLineItmUseRsrcGrant, QuotUseRsrcChosenPolicy, [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html), QuoteLineItemGroupClass, QuoteLineItemInsProductClause, QuoteLineItemRelatedObject, RateAdjustmentByAttribute, RateAdjustmentByTier, RateCard, RateCardEntry, RatingFrequencyPolicy, RatingRequest, RatingRequestBatchJob, RebateClaim, RebateClaimAdjustment, RebateMemberAggregateItem, RebateMemberClaimAggregate, RebateMemberProductAggregate, RebatePartnerSpecialPrcTrm, RebatePayment, RebatePayoutAdjustment, RebatePayoutSnapshot, RebateProgram, RebateProgramMember, RebateProgramMemberPayout, RebateProgramPayoutPeriod, RebatePtnrSpclPrcTrmBnft, ReceivedDocument, ReceivedDocumentType, RecordAlert, RecordAlertActionableTarget, RecruitmentContentSection, RecruitmentPosting, RecruitmentPostingCntntSect, RecruitmentRequisition, RecruitmentRequisitionLoc, RecruitmentRequisitionPtcp, ReferenceDataLoadLog, Referral, RefrigerantEmssnFctr, RegAuthorizationTypeProduct, RegClCmplControlVer, RegClCmplPlcyClVer, Regulation, RegulationClause, RegulationClauseVersion, RegulationParticipant, RegulationVersion, RegulatoryAuthority, RegulatoryAuthorizationType, RegulatoryCode, RegulatoryCodeAssessmentInd, RegulatoryCodeViolation, RegulatoryTrxnFee, RegulatoryTrxnFeeItem, ReinsAgreementLineItem, ReinsPolicyBordereauFact, ReinsProtocolProdtComponent, ReinsuranceAgreement, ReinsuranceProtocol, ReinsuranceProtocolAgreement, Release, RentalCarEmssnFctr, RentalCarEnrgyUse, ReportedConsumption, ResearchStdyCmprGroupCndt, ResearchStdyCndtStatusPrd, ResearchStdyRandomization, ResearchStdySearchableField, ResearchStudy, ResearchStudyCandidate, ResearchStudyCmprGroup, ResearchStudyProtocolInfo, ResearchStudyRelation, ResearchStudyRndmBlockSlot, ResidentialLoanApplication, [ResourceAbsence](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-resourceabsence.html), RestrictedParty, RetailLocationGroup, RetailStore, RetailStoreGroupAssignment, RetailStoreKpi, RetailVisitKpi, [ReturnOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorder.html), [ReturnOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorderlineitem.html), RightsQuote, RightsQuoteLineItem, RightsQuoteLineMediaTitle, Risk, RiskBusinessOpsProcess, RiskCmplCtlVersion, RiskEvalSurveyInvt, RiskEvaluation, RiskPolicyClauseVersion, RiskRegClauseVersion, RiskRelatedScope, RiskScenario, RiskScopeType, Route, RsrchStdyRandomizationBlock, RsrchStdyRandomizationCrit, [SOSSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sossession.html), SalesAgreement, [SalesContractLine](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salescontractline.html), SalesContractLineItem, SampleRequest, SampleRequestItem, ScheduleBrdcstApptResource, ScheduleBroadcast, ScheduleBroadcastAppointment, ScheduleBroadcastTerritory, SchedulingWorkspace, SchedulingWorkspaceTerritory, Scope3CrbnFtprnt, Scope3EmssnSrc, Scope3PcmtItem, Scope3PcmtSummary, SearchableReferenceDocument, SecuritiesHolding, SellerProduct, SequenceGapReconciliation, SequencePolicy, [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html), ServiceAppointmentAsset, ServiceAppointmentDependency, ServiceAppointmentGroup, [ServiceContract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecontract.html), [ServiceCrew](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecrew.html), [ServiceCrewMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecrewmember.html), ServiceInfoRequestDetail, ServiceInfoRequestOperation, ServiceInfoRespOvrideOpt, ServiceInfoRespResourceUrl, ServiceInfoRespSuggestion, ServiceInfoResponseAction, ServiceInfoResponseCoverage, ServiceInfoRqstOpOutcome, ServiceInformationRequest, ServiceInformationResponse, ServicePoint, [ServiceRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicerequest.html), [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html), ServiceResourceCostRule, ServiceResourceLeaveBalance, [ServiceScheduleRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceschedulerequest.html), ServiceTerritoryRelationship, SharedSavingPaymentAgreement, [Shift](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shift.html), [ShiftPattern](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shiftpattern.html), [ShiftPatternEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shiftpatternentry.html), [Shipment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipment.html), [ShipmentItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipmentitem.html), [ShippingCarrier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingcarrier.html), [ShippingCarrierMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingcarriermethod.html), SignatureTask, SignatureTaskLineItem, SocialContributionSum, [Solution](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-solution.html), [SourceCodeRepoProvider](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sourcecoderepoprovider.html), [SourceCodeRepository](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sourcecoderepository.html), [SourceCodeRepositoryBranch](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sourcecoderepositorybranch.html), Specimen, Sprint, SrvcMgmntRecEvntAsgnt, StageTransitionEntry, StandardCareFeeAgreement, StgTrnsUndwrEvaluation, StnryAssetAnnualFact, StnryAssetCrbnFtprnt, StnryAssetCrbnFtprntItm, StnryAssetEnrgyUse, StnryAssetEnvrSrc, StnryAssetWaterActvty, StnryAssetWaterFtprnt, StnryAssetWtrFtprntItm, StockRotExecItem, StockRotationExecution, StoreActionPlanTemplate, StoreAssortment, StoreProduct, Subject, SubjectAssignment, SubjectMaterialTemplate, SubjectProduct, SuccessTeam, SuggestedAssessmentDef, SuggestedAssessmentReason, SupplementalCompensation, [Supplier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-supplier.html), SupplierProduct, Surcharge, SurveyQstnResponseOffline, [SurveyQuestion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyquestion.html), SurveyResponseOffline, SustainabilityCredit, SustainabilityPurchase, SustainabilityScorecard, SustainabilityStakeholder, SustainabilityTask, SustainabilityTaskGroup, SustnMaterialUseSummary, SvcInfoRelatedQuestionnaire, SvcInfoRespCoverageDetail, TagCategory, TaxDisclosureSummary, Team, TeamMember, TelemetryActionRelatedProcess, Term, TerrGeoAssignmentRule, TerrProvAffilAssignRule, TerritoryAccountScore, TerritoryAcctProdMsgScore, TerritoryAcctRcmdAction, TerritoryBusinessPlan, TerritoryContentTmplAsgnt, TerritoryProdtQtyAllocation, TerritoryUserDowntime, [TimeSheet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-timesheet.html), [TimeSheetEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-timesheetentry.html), TimeSheetEntryItem, TimeSheetValidationError, TimeSheetWageTypeSummary, Tour, TourTemplate, TrackedCommunication, TrackedCommunicationDetail, TrainingCourseParticipant, TransactionUsageEntitlement, TransitTime, [TravelMode](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-travelmode.html), TrnCourse, UnderwritingRule, UnderwritingRuleGroup, UnitOfMeasureConversion, UsageBillingPeriodItem, UsageCmtAssetRelatedObj, UsageCommitmentPolicy, UsageEntitlementAccount, UsageEntitlementBucket, UsageEntitlementEntry, [UsageImpactFactor](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-usageimpactfactor.html), [UsageImpactGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-usageimpactgroup.html), [UsageImpactGroupFactor](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-usageimpactgroupfactor.html), [UsageImpactGroupPgmMeasure](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-usageimpactgrouppgmmeasure.html), [UsageImpactGroupVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-usageimpactgroupversion.html), UsageOveragePolicy, UsageRatableSumCmtAssetRt, UsageRatableSummary, UsageResourcePolicy, UsageSummary, UserEsignVendorIdentifier, UserFinancialAuthority, [UserLocationAssignment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userlocationassignment.html), UserReaction, Vehicle, VehicleAssetCrbnFtprnt, VehicleAssetEmssnSrc, VehicleAssetEnrgyUse, VehicleUserAssignment, VendorProject, VettingEvaluation, VideoCallPtcpRequest, VideoCallPtcpSession, ViolationEnforcementAction, ViolationType, ViolationTypeAssessmentInd, Visit, VisitedParty, VolunteerInitiative, VolunteerProject, Waitlist, WaitlistParticipant, [WarrantyTerm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-warrantyterm.html), WarrantyTermCoverage, WasteFootprint, WasteFootprintItem, WatchlistedLearner, WebCartActivity, WebCartDocument, [WebStoreMessageContent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstoremessagecontent.html), [WebStorePricebook](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstorepricebook.html), [WorkCoaching](https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-workcoaching.html), [WorkGoal](https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-workgoal.html), [WorkItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workitem.html), [WorkItemComponent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workitemcomponent.html), WorkItemComponentList, [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html), WorkOrderDiagnosis, [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html), [WorkPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workplan.html), [WorkPlanSelectionRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workplanselectionrule.html), [WorkPlanTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workplantemplate.html), [WorkPlanTemplateEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workplantemplateentry.html), WorkProcedure, WorkProcedureStep, WorkReport, WorkReportLineItem, [WorkStep](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workstep.html), [WorkStepTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worksteptemplate.html), WorkTypeAssetType, WorkTypeCareSpecialty, WorkTypeCodeSetBundle, WorkTypeExtension, WorkTypeGroupRole, WorkTypeStep, WorkTypeStepLdTimeOvride, WorkerCompCoverageClass, WstDispoEmssnFctrSet, WstDispoEmssnFctrSetItm, YearlyUsageTrkgDataGap

### WhoCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 25.0
- **Description:** Available to organizations that have Shared Activities enabled. Represents the count of related EventRelations pertaining to the `WhoId`.

### WhoId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The WhoId represents a human such as a lead or a contact. WhoIds are polymorphic. Polymorphic means a WhoId is equivalent to a contact’s ID or a lead’s ID. The label is `Name ID`.

If Shared Activities is enabled, the value of this field is the ID of the related lead or primary contact. If you add, update, or remove the WhoId field, you might encounter problems with triggers, workflows, and data validation rules that are associated with the record. The label is `Name ID`.

If the `JunctionIdList` field is used, all `WhoId`s are included in the relationship list.

Beginning in API version 37.0, if the contact or lead ID in the `WhoId` field isn't in the `EventWhoIds` list, no error occurs and the ID is added to the `EventWhoIds` as the primary `WhoId`. If `WhoId` is set to null, an arbitrary ID from the existing `EventWhoIds` list is promoted to the primary position.

This is a polymorphic relationship field.
- **Relationship name:** Who
- **Relationship type:** polymorphic
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

## Usage

Use Event to manage calendar appointments.

**Querying and Filtering Events**

Queries on events are denied before they time out if they involve amounts of data that are deemed too large. In such cases, the exception code `OPERATION_TOO_LARGE` is returned. If you receive `OPERATION_TOO_LARGE`, refactor your query to return or scan a smaller amount of data.

When querying for events with a specific due date, you must filter on both the `ActivityDateTimeand` and `ActivityDate` fields. For example to find all events with a due date of February 14, 2003, you need two filters:

- One filter with the `ActivityDate` field equal to the Coordinated Universal Time (UTC) time zone on February 14, 2003.
- One filter with the `ActivityDate` field greater than or equal to midnight on February 14, 2003 in the user’s local time zone AND less than or equal to midnight on February 15, 2003 in the user’s local time zone.

Alternatively, in API version 13.0 and later, you can find events with a specific due date by filtering on `StartDateTime`. For example, to find all events with a due date of February 14, 2003, filter with the `StartDateTime` greater than or equal to midnight on February 14, 2003 in the user's local time zone AND less than or equal to midnight on February 15, 2003 in the user's local time zone.

The `EventId` field of an EventRelation object always points to the master record. An invitee on a group event can query the EventRelation object to view the master record.

**Multiday Events**

- Multiday events are available in API version 13.0 and later. Also, in earlier versions SOQL queries don’t return multiday events.
- Multiday events are enabled through the user interface from Setup by entering `Activity Settings` in the `Quick Find` box, then selecting **Activity Settings**.
- If the multiday event feature is enabled, then API versions 13.0 and later support values greater than 1440 for the `DurationInMinutes` field. API versions 12.0 and earlier can’t access event objects whose `DurationInMinutes` is greater than 1440.
- Multiday events can’t exceed 14 days.

**Event Series and Recurring Events**

In Lightning Experience, events with multiple occurrences are called event series, and are indicated when the `IsRecurrence2` field is set to `true`. In Salesforce Classic, events with multiple occurrences are called recurring events, and are indicated when the `IsRecurrence` field is set to `true`. Both fields can’t be set to true for the same event.

- Lightning Experience event series are available in API version 44.0 and later as read-only fields. Recurrence patterns, specified by the Recurrence2PatternText field, are creatable in API version 52.0 and later. Salesforce Classic recurring events are available in API version 7.0 and later. In earlier versions, SOQL queries don’t return any Lightning Experience event series.
- After an event is created, you can’t change the values of `IsRecurrence2` or `IsRecurrence` from `true` to `false` or vice versa.
- You can’t set fields associated with `IsRecurrence2` for events where `IsRecurrence` is set to `true`, or vice versa.
- For Lightning Experience event series where `IsRecurrence2` is `true`, if you’d like to delete a single or all remaining events, use the REST API call. For Salesforce Classic recurring events where `IsRecurrence` is `true`, all past and future events in the series are removed when you delete the recurring event series through the API. However, when you delete the recurring event series through the user interface, only future occurrences are removed.
- For Lightning Experience event series in API version 58.0 and later, when you change a future event, events in the entire series also change. When you change a past event, `IsRecurrence2Exception` is set to `true` and only that past event changes.
- When creating a Salesforce Classic recurring event series, the duration of the event must be 24 hours or less. When the Salesforce Classic recurring event series is created, you can extend the length of individual occurrences beyond 24 hours if Multiday events are enabled; see **Multiday Events**.
- For Salesforce Classic recurring events, `RecurrenceStartDateTime`, `RecurrenceEndDateOnly`, `RecurrenceType`, and any properties associated with the given recurrence type (see the Recurrence Field Usage for Salesforce Classic Recurring Events table) must be populated.
- When updating a Salesforce Classic recurring event series, it’s not possible to update the `EventRelation` for the event series object and the EventRelation for the series object occurrences at the same time.
- Lightning Experience event series have no series ID, so it’s not possible to locate other occurrences in the series. In Salesforce Classic recurring events, you can use `RecurrenceActivityId` to locate other occurrences.
- For both Lightning Experience event series and Salesforce Classic recurring events, when a series repeats every day, month, or year, you can only schedule occurrences one time per day, month, or year. The week option lets you schedule occurrences multiple days per week.

[Limits for Lightning Experience event series](https://help.salesforce.com/s/articleView?id=sales.creating_events_lex.htm&type=5) and [limits for Salesforce Classic recurring events](https://help.salesforce.com/s/articleView?id=sales.creating_events_cex.htm&type=5) also apply.

**Lightning Experience Event Series and Recurring Events**

Use the `Recurrence2PatternText` field to specify the recurrence pattern for Lightning Experience event series. These recurrence patterns, called reference rules or RRULES, support a subset of the RFC 5545 standards. This table includes common RRULE examples.

| Recurrence Pattern | RRULE Example |
| --- | --- |
| Every day for five days | `RRULE:FREQ=DAILY;INTERVAL=1;COUNT=5` |
| Every Monday, Tuesday, Wednesday, Thursday, and Friday with no end date | `RRULE:FREQ=WEEKLY;INTERVAL=1;BYDAY=MO,TU,WE,TH,FR` |
| Every two weeks on Monday and Friday for 10 occurrences | `RRULE:FREQ=WEEKLY;INTERVAL=2;BYDAY=MO,FR;COUNT=10` |
| Monthly on the first day of the month until January 1, 2020 | `RRULE:FREQ=MONTHLY;INTERVAL=1;BYMONTHDAY=1;UNTIL=20200101T100000Z` |
| Yearly on July 4th for three years (in this example, specify the date using StartDateTime) | `RRULE:FREQ=YEARLY;INTERVAL=1;BYMONTH=7;BYMONTHDAY=4;COUNT=3` |
| Daily until January 1, 2022 with no end date | `RRULE:FREQ=DAILY;UNTIL=20220101T000000Z` |
| Every third Friday of the month with no end date | `RRULE:FREQ=MONTHLY;BYSETPOS=3;BYDAY=FR` |

The RRULE defined by `Recurrence2PatternText` supports a subset of the RFC 5545 standard for internet calendaring and scheduling. Supported RRULE parts include FREQ, BYMONTH, BYMONTHDAY, BYDAY, WKST, BYSETPOS, INTERVAL, UNTIL, and COUNT.

When the event record is saved, the RRULE might be modified to follow the required format:

- The RRULE parts are placed in the following order: FREQ, BYMONTH, BYMONTHDAY, BYDAY, WKST, BYSETPOS, INTERVAL, UNTIL, and COUNT.
- Any missing default values are inserted. For example, if the RRULE doesn't include INTERVAL, then `INTERVAL=1` is added.
- The RRULE is prefaced with `RRULE:` if that preface is missing.

| RRULE Part | Supported RFC 5545 Implementation |
| --- | --- |
| FREQ | Required. Indicates the type of recurrence rule. Allowed values are:<br><ul><li>`DAILY`—supported parts include FREQ, INTERVAL, UNTIL, and COUNT.</li><li>`WEEKLY`—supported parts include INTERVAL, UNTIL, COUNT, BYDAY, and WKST. BYDAY is required, but can't be preceded by a number.<br>For example, to indicate weekly on Tuesday and Thursday until September 1, 2023, use `RRULE:FREQ=WEEKLY;UNTIL=20230901T000000Z;BYDAY=TU,TH`</li><li>`MONTHLY`—supported patterns include:<br><ul><li>BYMONTHDAY<br>For example, to indicate monthly on the third day of the month use: `RRULE:FREQ=MONTHLY;BYMONTHDAY=3`</li><li>BYDAY and BYSETPOS<br>For example, to indicate the last weekday of the month, use `RRULE:FREQ=MONTHLY;BYDAY=MO,TU,WE,TH,FR;BYSETPOS=-1`</li><li>BYDAY, where the BYDAY values are specified with a numeric value<br>For example, to indicate monthly on the first Friday for 10 occurrences, use `RRULE:FREQ=MONTHLY;COUNT=10;BYDAY=1FR`</li></ul></li><li>`YEARLY`—supported patterns include:<br><ul><li>BYMONTH, BYDAY, and BYSETPOS<br>For example, to indicate every year on the second Friday of January, use `RRULE:FREQ=YEARLY;BYMONTH=1;BYDAY=FR;BYSETPOS=2`</li><li>BYMONTH and BYMONTHDAY<br>For example, to indicate every year on October 31, use `RRULE:FREQ=YEARLY;BYMONTH=10;BYMONTHDAY=31`<br>For example, to create a maintenance pattern such as twice in May, and September on 7th and 15th; and one time in June/July/August on the 1st, use two RRULEs: `RRULE: FREQ=MONTHLY; BYMONTH=5,9; BYMONTHDAY=7, 15` `RRULE:FREQ=MONTHLY; BYMONTH=6,7,8; BYMONTHDAY=1`</li></ul></li></ul> |
| BYMONTH | The month. Valid values are `1` to `12`. |
| BYMONTHDAY | The day of the month. Valid values are `1` to `31`. If BYMONTHDAY is `31` and the month has fewer than 31 days, the event is created on the last day of the month. |
| BYDAY | A comma-separated list of days of the week. Valid values are `SU`, `MO`, `TU`, `WE`, `TH`, `FR`, `SA`. For RRULES with yearly or monthly frequency, BYDAY must be one of:<br><ul><li>a single day</li><li>weekend days</li><li>weekdays</li><li>every day of the week</li></ul><br>Each BYDAY value can be preceded by an integer that indicates the nth occurrence of a specific day within the monthly or yearly RRULE. Allowed values are `-1`, `1`, `2`, `3`, and `4`. You can't use different numbers in the BYDAY values. For example, this RRULE isn’t supported: `RRULE:FREQ=MONTHLY;INTERVAL=2;COUNT=10;BYDAY=1SU,-1SU ` If BYDAY values are prefaced with a number, the RRULE can't include BYSETPOS. |
| WKST | Specifies the day on which the workweek starts. Valid values are `MO`, `TU`, `WE`, `TH`, `FR`, `SA`, and `SU`. Default value is based on the user's locale. |
| BYSETPOS | A comma-separated list of values that correspond to the nth occurrence within the set of recurrence instances specified by the rule. Valid values are `-1`, `1`, `2`, `3`, or `4`. Default value is `1`.<br>For example, to indicate the last weekday of the month, use: `RRULE:FREQ=MONTHLY;BYDAY=MO,TU,WE,TH,FR;BYSETPOS=-1` |
| INTERVAL | The repetition interval. Valid values are:<br><ul><li>an integer between `1` and `999` if FREQ=DAILY</li><li>an integer between `1` and `99` if FREQ=WEEKLY or FREQ=MONTHLY</li><li>`1` if FREQ=YEARLY</li></ul><br>Default value is `1`. |
| UNTIL | Specifies the datetime in UTC format when the recurrence rule stops. The supported format is yyyyMMddTHHmmssZ, for example: 20210419T083000Z.<br>An RRULE can't contain both UNTIL and COUNT. A recurring event without either UNTIL or COUNT repeats indefinitely. |
| COUNT | The number of occurrences. Allowed values are 1 to 999.<br>An RRULE can't contain both UNTIL and COUNT. A recurring event without either UNTIL or COUNT repeats indefinitely. |
| BYWEEKNO | Specifies a comma-separated list of values that specify weeks of the year. Valid values are:<br><ul><li>`1` to `53`</li><li>`-53` to `-1`</li></ul><br>For example, to indicate specific weeks in a year, use: `RRULE: BYWEEKNO=20, -20`.<br>This rule part can’t be used when the FREQ rule part is set to anything other than YEARLY. For example, 3 represents the third week of the year.<br>Note: Assuming a Monday week start, week 53 can only occur when Thursday is January 1 or if it’s a leap year and Wednesday is January 1. |
| BYYEARDAY | Specifies a comma-separated list of values that specify days of the year. Valid values are:<br><ul><li>`1` to `366`</li><li>`-366` to `-1`</li></ul><br>For example, to indicate specific days in a year, use: `RRULE:BYYEARDAY=1,100,200`; or, `RRULE:BYYEARDAY=1,-2`. |

**Salesforce Classic Event Series and Recurring Events**

This table describes the usage of recurrence fields for Salesforce Classic recurring events. Each recurrence type must have all of its properties set. All unused properties must be set to null.

| RecurrenceType Value | Properties | Example Pattern |
| --- | --- | --- |
| RecursDaily | RecurrenceInterval | Every second day |
| RecursEveryWeekday | RecurrenceDayOfWeekMask | Every weekday - can’t be Saturday or Sunday |
| RecursMonthly | RecurrenceDayOfMonth RecurrenceInterval | Every second month, on the third day of the month |
| RecursMonthlyNth | RecurrenceInterval RecurrenceInstance RecurrenceDayOfWeekMask | Every second month, on the last Friday of the month |
| RecursWeekly | RecurrenceInterval RecurrenceDayOfWeekMask | Every three weeks on Wednesday and Friday |
| RecursYearly | RecurrenceDayOfMonth RecurrenceMonthOfYear | Every March on the 26th day of the month |
| RecursYearlyNth | RecurrenceDayOfWeekMask RecurrenceInstanceRecurrenceMonthOfYear | The first Saturday in every October |

**Attendees, Invitees, and Resources**

The field `GroupEventType` indicates that event participants are included on an event. You can add a resource to an event only when the resource is available. The only attendance status that can be assigned to resources is Accepted. Events can’t be saved when resources you’ve added aren’t available.

Child attendee events aren’t supported in Apex Triggers. When a recurring event has attendees, Salesforce creates child event records for each attendee for each recurrence. However, these child attendee event records don’t appear in `Trigger.new` or other trigger context variables. Only the host’s event records are accessible in the trigger context.

**JunctionIdList**

To create an event using `JunctionIdList`, IDs are pulled from the related contacts and both the event and the `EventRelation` records are created in one API call. If the `EventRelation` fails, the event is rolled back because it’s all done in a single API call.

```
public void createEventNew(Contact[] contacts) {
	String[] contactIds = new String[contacts.size()];
	for (int i = 0; i < contacts.size(); i++) {
		contactIds[i] = contacts[i].getID();
	}
	Event event = new Event();
	event.setSubject("New Event");
	event.setEventWhoIds(contactIds);
	SaveResult[] results = null;
	try {
		results = connection.create(new Event[] {
			task
		});
	} catch (ConnectionException ce) {
		ce.printStackTrace();
	}
}
```

**Syncing Events with Lightning Sync**

Attendee statuses (Accepted or Maybe, Declined, or No Response) sync from Microsoft® Exchange or Google to Salesforce, but not from Salesforce to Exchange or Google. Be wary of creating API flows that update attendee status in Salesforce for users set up to sync both ways. Eventually the original Exchange or Google status overrides the update made in Salesforce.

**Shared Field-Level Security for Event and Task Objects**

Metadata deployments for the Event object must include the field-level security for the Task object. Shared field-level security prevents each object from changing the field-level security of the associated object.

Metadata deployments that include field-level security for only one of either the Event or Task objects can cause field-level security changes to the other object that aren't reflected in the metadata.

- If field-level security is enabled for one object, then field-level security is enabled for both objects.
- If field-level security is disabled for one object, then it's disabled for both objects.

**note:** A missing entry in the metadata is treated as field-level security being disabled.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [EventChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 44.0.

- [EventFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md): Introduced in API version 20.0.

