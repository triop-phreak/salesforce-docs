---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed74358d6140231db9f7934a8e81a0b5b80d5c8ad70a4e0a05c5be2e8a5b3f81
title: EmailMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-emailmessage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailmessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a244c7362b89dc0699f328578888b3c0f979b5cb0fc93561dedf2a2d2909e743
products:
  - Salesforce Platform
---
# EmailMessage

Represents an email in Salesforce.

## Version

Introduced in API version 6.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- EmailMessage is only available for orgs that use Email-to-Case or Enhanced Email, which is automatically enabled for most customers.
- To use reply and forward functionality, `FromAddress` must specify an email address that exists in EmailMessageRelation, with a `RelationType` of `FromAddress`.
- The `Status` field is mostly read-only. You can change the status only from `New` to `Read`.
- The `HtmlBody` and `RelatedToId` fields are supported in Classic list views but not in Lightning list views. In related lists and search results in Lightning Experience, these fields either don’t appear, show blank values, or result in an error.
- `update()` is supported when an email record is in `Draft` status, and `IsPrivateDraft` is `false`. It’s also supported if the email status is `Draft`, `IsPrivateDraft` is `true,` and `CreatedBy` is associated with the current user. When the email record isn’t in `Draft` status, the `IsExternallyVisible` field and custom fields only can be updated.
- Set the Update Email Messages user permission for users, such as an Automated Case User, who run automated processes that modify email message-related records. With the Update Email Message permission set, users’ processes can modify EmailMessageRelation and ContentDocumentLink records that are related to an email message that isn’t in Draft status. Don’t set this user permission for other users.
- Access to an email message depends on the associated object. The user who created the email is specified in `CreatedById` and always has access, unless that user is a guest user. Guest users have read access if the message is marked as `IsExternallyVisible`.
- The object that’s used to determine access differs for Email-to-Case and Enhanced Email.

- Email-to-Case—When Email-to-Case is enabled and the email is Case-based (the `ParentId` field is Case), access depends on the user’s access to the related Case record. If the email message is a draft, only the user in the `CreatedById` field or users with the Modify All Data permission can access it.
- Enhanced Email—Access is activity-based. The `ActivityId` field specifies an associated Task record. You can control access to activity-based objects with the [Access Activities permission](https://help.salesforce.com/s/articleView?id=sales.activity_access_user_perm.htm&type=5). Users with the Modify All Data permission can also access the message.
- When you use the API to insert EmailMessage records in bulk, the same access rules apply: access is based on cases in `ParentId` fields or by tasks in `ActivityId` fields. When inserting a single record, set the `CreatedById` field to the user performing the operation or leave it blank.

## Fields

### ActionCadenceStepTrackerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 45.0
- **Relationship name:** ActionCadenceStepTracker
- **Relationship type:** relationship
- **Refers to:** [ActionCadenceStepTracker](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadencesteptracker.html)

### ActivityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the activity that is associated with the email. Usually represents an open task that is created for the case owner when a new unread email message is received. `ActivityId` can only be specified for emails on cases. It’s auto-created for other entities.
- **Relationship name:** Activity
- **Relationship type:** relationship
- **Refers to:** [Task](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-task.html)

### AttachmentIds

- **Type:** string
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 41.0
- **Description:** A comma-separated list of email attachments. This is used by the Send Email quick action when you use Salesforce Classic email templates. Maximum length is 32, 768 characters.

### AutomationType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 60.0
- **Description:** A picklist value that determines if an outgoing email was manually created or AI-generated.
- **Possible values:**
  - **AiAssisted** — AiAssisted — Email is AI-generated, but sent by human.
  - **AiAutomated** — AiAutomated — Email is generated and sent by AI.
  - **Null** — Null — Email is created and sent by human.

### BccAddress

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** A string array of email addresses for recipients who were sent a visually impaired carbon copy of the email message. Include only email addresses that aren’t associated with Contact, Lead, or User records in Salesforce. If the recipient is a contact, lead, or user, add their ID to the `BccIds` field instead of adding their email address to the `BccAddress` field. When adding their ID, the email message is automatically associated with the contact, lead, or user. For an Experience Cloud site user who isn’t the sender of the email, this field returns null.

You can’t send emails unless there’s at least one recipient.

### CcAddress

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** A string array of email addresses for recipients who were sent a carbon copy of the email message. Include only email addresses that aren’t associated with Contact, Lead, or User records in Salesforce. If the recipient is a contact, lead, or user, add their ID to the `CcIds` field instead of adding their email address to the `CcAddress` field. Then the email message is automatically associated with the contact, lead, or user.

You can’t send emails unless there’s at least one recipient.

### ClientThreadIdentifier

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 56.0
- **Description:** A value used by third-party email clients to identify which thread an email belongs to. See [Email-to-Case Threading](https://help.salesforce.com/s/articleView?id=service.support_email_to_case_threading.htm&type=5) for more information.

### EmailRoutingAddressId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Description:** Stores the ID of the email routing address used to create the email. This value is set when the email is processed by Email-to-Case service. When this field is set, EmailMessage.Incoming cannot be `false`.
- **Relationship name:** EmailRoutingAddress
- **Relationship type:** relationship
- **Refers to:** [EmailRoutingAddress](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailroutingaddress.html)

### EmailTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 45.0
- **Description:** The email template, if any, that was chosen for the email. This field is populated in Lightning Experience only.

This is a relationship field.
- **Relationship name:** EmailTemplate
- **Relationship type:** relationship
- **Refers to:** [EmailTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailtemplate.html)

### FirstLinkClickedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The timestamp for when a link in the email was first clicked.

### FirstOpenedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 44.0
- **Description:** The date the email was first opened.

To see this field, enable email tracking in your org.

### FromAddress

- **Type:** email
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The address that originated the email. When using this field, specify an email address that exists in EmailMessageRelation, with a `RelationType` of `FromAddress`.

EmailMessages in Draft status with `IsPrivateDraft `set to `true` must use the user's address, a verified org-wide email address, or a verified Email-to-Case routing address in the `FromAddress` field.

### FromId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 39.0
- **Description:** The contact, lead, or user who sent the email. Maximum length is 18 characters.
- **Relationship name:** From
- **Relationship type:** polymorphic
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### FromName

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The sender’s name. When using this field, specify an email address that exists in EmailMessageRelation, with a `RelationType` of `FromAddress`.

### HasAttachment

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the email was sent with an attachment (`true`) or not (`false`).
- **Default value:** false

### HasReply

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 67.0
- **Description:** Indicates whether the email has a reply (`true`) or not (`false`). The default value is `false`.
- **Default value:** false

### Headers

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The Internet message headers of the incoming email. Used for debugging and tracing purposes. Doesn’t apply to outgoing emails.

### HtmlBody

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The body of the email in HTML format.

You can’t send emails unless at least one of these fields has content.

- Subject field
- HTML Body or Text Body field

As the sender, you can provide the content, or it can be automatically inserted using predefined values. An email template can also include the content for these fields.

### Incoming

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the email was received (`true`) or sent (`false`).
- **Default value:** false

### IsBounced

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 44.0
- **Description:** Indicates whether the email bounced.

This field is set to True for bounced emails in orgs using Lightning Threading. It’s not set to True for orgs using Ref ID threading.

To see this field, enable bounce management in your org.
- **Default value:** false

### IsClientManaged

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 40.0
- **Description:** If EmailMessage is created with `IsClientManaged` set to `true`, users can modify `EmailMessage.ContentDocumentIds` to link file attachments even when the `Status` of the EmailMessage isn’t set to `Draft`. When this field is set to `true` and Enhanced Email is enabled, a Task record is created for the EmailMessage regardless of Email-to-Case settings.
- **Default value:** false

### IsExternallyVisible

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 33.0
- **Description:** If the Experience Cloud site case feed is enabled, `IsExternallyVisible` controls the external visibility of emails in sites. When `IsExternallyVisible` is set to `true`—its default value—external users see the email message in the case feed.

- Emails remain visible in the Emails related list whether or not this field is set to true. For security reasons, we recommend that you remove this related list from your case page layout for external community users.
- Only emails with a value in the `ParentId` field can be made externally visible in sites.
- This field can’t be updated if the email’s `Status` is set to `Draft`.
- The `Enable Case Feeds in Experience Cloud Sites` organization preference in Setup makes case-related emails, comments, and updates visible to site members.
 When this preference is off, `IsExternallyVisible` is True by default for the EmailMessage. When this preference is on, `IsExternallyVisible` defaults to True only if the case contact email is the sender or the recipient of the `EmailMessage.` Otherwise, `IsExternallyVisible` defaults to False.
- **Default value:** false

### IsLinkClicked

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 66.0
- **Description:** Indicates whether a link in the email has been clicked (`true`) or not (`false`). The default value is `false`.
- **Default value:** false

### IsLinkTracked

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 66.0
- **Description:** Indicates whether there are any URLs in the email that can be tracked (`true`) or not (`false`). The default value is `false`.
- **Default value:** false

### IsOpened

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 44.0
- **Description:** Indicates whether the email has been opened.

To see this field, enable email tracking in your org.
- **Default value:** false

### IsPrivateDraft

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 43.0
- **Description:** If `IsPrivateDraft` is set to `true`, then only the` CreatedById` user can view, update, and send this email draft. If` IsPrivateDraft` is set to `false`, then any user with permissions to work on the case can see these drafts. After the email is sent, then this field is updated to be `false`. Public drafts are loaded and visible in Salesforce Classic while Private Drafts are only used in Lightning Experience.
- **Default value:** false

### IsTracked

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 44.0
- **Description:** Indicates whether the email is being tracked.

To see this field, enable email tracking in your org.
- **Default value:** false

### LargeHtmlBody

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 65.0

### LastLinkClickedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The timestamp for when a link in the email was last clicked.

### LastOpenedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 44.0
- **Description:** The date the email was last opened.

To see this field, enable email tracking in your org.

### MessageDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date the email was created.

For inbound emails, Email-to-Case sets this field using the Date header. The Date header is set by the email client and is subject to the sender's time preferences.

### MessageIdentifier

- **Type:** string
- **Properties:** Create, Filter, idLookup, Nillable, Sort, Update
- **Introduced:** API version 39.0
- **Description:** The ID of the email message.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Introduced:** API version 56.0
- **Description:** A name for the email message that's derived from the first 255 characters of the Subject field. If the Subject field is empty, a localized string of `[No Subject]` is used. This field is read-only and can’t be created or updated.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the case that’s associated with the email.

This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

### RelatedToId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 37.0
- **Description:** The `RelatedToId` represents nonhuman objects such as accounts, opportunities, campaigns, cases, or custom objects. RelatedToIds are polymorphic. Polymorphic means a RelatedToId is equivalent to the ID of a related object.

You must have access to at least one entity listed under Refers To to access RelatedToId.

You can update `RelatedToId` when `IsClientManaged` is set to `true`.

`RelatedtoId` and `ParentId` should have the same value when `ParentId` is set. You might see unexpected results otherwise.

This is a polymorphic relationship field.
- **Relationship name:** RelatedTo
- **Relationship type:** polymorphic
- **Refers to:** AcadTermEnrlPolicyRuleLog, AcademicAccessLog, AcademicCredential, AcademicInterest, AcademicOrder, AcademicReviewRequest, AcademicReviewRequestItem, AcademicRole, AcademicRoleMapping, AcademicRoleObjectAccess, AcademicSession, AcademicTarget, AcademicTerm, AcademicTermEnrollment, AcademicTermPolicyRule, AcademicTermRegstrnTimeline, AcademicYear, AccessDelegationRequest, [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), AccountAccountRelation, AccountBillingAccount, AccountFinancialSummary, AccountFlattenedHierarchy, AccountForecast, AccountInternalOrgUnit, AccountLeadTime, [AccountPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplan.html), [AccountPlanObjective](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplanobjective.html), AccountPlanObjectiveCategory, [AccountPlanObjectiveMeasure](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplanobjectivemeasure.html), AccountPlanParticipant, AccountPlanRelaObjAnalysis, AccountPlanRelationship, AccountPlanStakeholder, AccountPlanStkhldrProduct, AccountProductCategoryClsfn, AccountRole, AccountServicePreference, AccountTeamMemberPeriod, AccountingPeriod, Accreditation, AcctMgrTarget, AcctPlanPtcpStakeholder, ActionPlanStatusPeriod, ActionPlanTemplateAssignment, ActionVisibility, ActionableEventOrchestration, ActionableEventSubtype, ActionableEventType, ActivityPlan, ActivityTiming, AdAvailabilityDimensions, AdAvailabilityJob, AdAvailabilityViewConfig, AdAvailableTargetSegment, AdAvailableTargetSegmentValue, AdBuyServerAccount, AdCreativeSizeType, AdDemographicCode, AdDigitalAvailability, AdLinearAvailability, AdOperationJobRun, AdOperationJobRunOutcome, AdOpportunity, AdOpportunityLineItem, AdOpportunityObjective, AdOpportunityTargetValue, AdOrderItem, AdOrderItemAdSpaceSpec, AdOrderItemAdSpcSpecLoc, AdOrderItemCreativeSizeType, AdOrderItemDeliveryFrequency, AdOrderItemDeliverySchedule, AdOrderItemPrintIssue, AdOrderItemPrmtProduct, AdOrderItemUnitsSplit, AdOrderLineAdTarget, AdOrderLineHiatus, AdOrderLineTargetExpression, AdOrderLineTargetValue, AdPageLayoutType, AdProductDefaultTargetCategory, AdProductDefaultTargetValue, AdProductTargetCategory, AdQuote, AdQuoteLine, AdQuoteLineAdSpaceSpec, AdQuoteLineAdSpcSpecLoc, AdQuoteLineAdTarget, AdQuoteLineCreativeSizeType, AdQuoteLineDeliveryFrequency, AdQuoteLineDeliverySchedule, AdQuoteLineHiatus, AdQuoteLinePrintIssue, AdQuoteLinePrmtProduct, AdQuoteLineTargetExpression, AdQuoteLineTargetValue, AdQuoteLineUnitsSplit, AdQuoteLinearMetrics, AdQuoteMediaTypeProperty, AdServer, AdServerAccount, AdServerAccountContact, AdServerUser, AdSpace, AdSpaceCapacity, AdSpaceCapacityAllocation, AdSpaceCreativeSizeType, AdSpaceGroupMember, AdSpaceSpecLocation, AdSpaceSpecProduct, AdSpaceSpecification, AdSpecMediaPrintIssue, AdTargetCategSgmtAdSrvr, AdTargetCategory, AdTargetCategorySegment, AdTargetSegmentValAdSrvr, AdTargetSegmentValue, AdTargetTemplate, AdTargetTemplateValue, AdUsage, AdUsageSummary, AdvAccountForecastFact, AdvAcctForecastSetPartner, AdvAcctForecastSetUse, AdvTherapyFieldOptOverride, AdverseEventAction, AdverseEventCause, AdverseEventContribFactor, AdverseEventEntry, AdverseEventOutcome, AdverseEventParty, AdverseEventSupportInfo, AdverseEvntResultingEffect, AiVisitRecommendRequest, AiVisitRecommendation, AiVisitTaskRcmd, AiVisitTaskRcmdRequest, AirTravelEmssnFctr, AirTravelEnrgyUse, AllergyIntolerance, AnnualEmssnInventory, AnnualEmssnInventoryExtension, AnnualEmssnRdctnTarget, AntiCorruptionInitSum, AppAlert, AppAlertTerritory, AppAlertUserResponse, AppFormEvalSectionPtcp, AppFormProdtFinclAccount, AppFormProductCollateral, Applicant, ApplicantApplicantRelation, ApplicationActionItem, ApplicationCase, ApplicationDecision, ApplicationForm, ApplicationFormEvalPtcp, ApplicationFormEvalSection, ApplicationFormEvaluation, ApplicationFormProduct, ApplicationFormProductDev, ApplicationFormProductFee, ApplicationFormProductProposal, ApplicationFormRelatedCode, ApplicationFormRelation, ApplicationFormSellerItem, [ApplicationFormTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-applicationformtemplate.html), ApplicationFormTerm, ApplicationRecommendation, ApplicationRecommender, ApplicationRenderMethod, ApplicationReview, ApplicationSectionDefinition, ApplicationStageDefExt, ApplicationStageDefinition, ApplicationTimeline, ApplnActnItemDocChecklistItem, ApplnRenderMethodAssignment, ApplnStageSectionDefinition, AppointmentCategory, AppointmentInvitation, AppointmentReason, Appraisal, AppraisalAdjustment, AppraisalItem, AppraisalItemAddOn, AppraisalItemProviderVal, [ApprovalSubmission](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-approvalsubmission.html), [ApprovalSubmissionDetail](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-approvalsubmissiondetail.html), [ApprovalWorkItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-approvalworkitem.html), [ApprovalWorkItemCondition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-approvalworkitemcondition.html), [ApprovalWorkItemCriteria](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-approvalworkitemcriteria.html), [ApptBundleAggrDurDnscale](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundleaggrdurdnscale.html), [ApptBundleAggrPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundleaggrpolicy.html), [ApptBundleConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundleconfig.html), [ApptBundlePolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlepolicy.html), [ApptBundlePolicySvcTerr](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlepolicysvcterr.html), [ApptBundlePropagatePolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlepropagatepolicy.html), [ApptBundleRestrictPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlerestrictpolicy.html), [ApptBundleSortPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlesortpolicy.html), AsmtIndDefExt, AsmtQstnMaterialityTpc, AsmtQstnRespRecommendation, Assessment, AssessmentDefinition, AssessmentEnvelope, AssessmentEnvelopeItem, AssessmentIndicatorDefinition, AssessmentQstnVerChoice2, AssessmentQuestion, AssessmentQuestionAssignment, AssessmentQuestionResponse, AssessmentQuestionSet, AssessmentQuestionSourceDoc, AssessmentQuestionVerChoice, AssessmentQuestionVersion, AssessmentReason, AssessmentSignature, AssessmentTask, AssessmentTaskContentDocument, AssessmentTaskDefinition, AssessmentTaskOrder, [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html), AssetAccountParticipant, AssetActionSrcPriceAdjustment, AssetCase, AssetContactParticipant, AssetDataSharingParticipant, [AssetDepreciation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetdepreciation.html), [AssetDowntimePeriod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetdowntimeperiod.html), AssetLocation, AssetMilestone, [AssetRelationship](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetrelationship.html), AssetServiceRequest, AssetTimeSheet, AssetTitle, AssetTitleParty, AssetType, [AssetWarranty](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetwarranty.html), [AssignedResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assignedresource.html), Assortment, AssortmentProduct, AssortmentSpec, AttendanceEntry, AttendancePolicy, AttendancePolicySourceType, AttendanceRecording, AttendanceSourceData, AttendanceSourceType, AttrPicklistExcludedValue, AttributeAdjustmentCondition, AttributeBasedAdjRule, AttributeBasedAdjustment, AttributeCategory, AttributeCategoryAttribute, [AttributeDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attributedefinition.html), [AttributePicklist](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attributepicklist.html), [AttributePicklistValue](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attributepicklistvalue.html), AuthApplicationAsset, AuthApplicationPlace, AuthLocationAccessSchedule, AuthTierDataUsePurpose, AuthorNote, AuthorizationTierDefinition, AuthorizedInsuranceLine, Award, BalanceAdjustmentRequest, Banker, Benefit, BenefitAsgntProviderLoc, BenefitAssignment, BenefitAssignmentAsset, BenefitDisbursement, BenefitDisbursementAdj, BenefitItemCode, BenefitPrvdSearchableFld, BenefitSchedule, BenefitScheduleAssignment, BenefitSession, BenefitSpecialty, BillingAccount, BillingAccountContact, BindingObjUsageRsrcPlcy, BindingObjectCustomExt, BindingObjectRateAdjustment, BindingObjectRateCardEntry, BiodiversitySummary, BldgEnrgyIntensity, BldgEnrgyIntensityVal, BldgSizeCategory, BnftAsgntBnftItemCode, BnftAuthTierDef, BoardCertification, BranchUnit, BranchUnitBusinessMember, BranchUnitCustomer, BriefSourceReference, BrokerOfRecord, [Budget](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budget.html), BudgetAllocation, [BudgetCategory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budgetcategory.html), [BudgetCategoryValue](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budgetcategoryvalue.html), BudgetMngEventType, [BudgetParticipant](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budgetparticipant.html), [BudgetPeriod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budgetperiod.html), BudgetProduct, BudgetTerritory, BundleBasedAdjustment, BundledCareFeeAgreement, BusOperProcParticipant, BusOperProcRegClVer, BusRegAuthTypeDependency, BusRegAuthorizationType, BusinessLicense, BusinessLicenseApplication, BusinessLicenseCodeSet, BusinessLicenseProduct, BusinessMilestone, BusinessOperationsProcess, BusinessProfile, BusinessType, [BuyerAccount](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyeraccount.html), [BuyerGroupPricebook](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyergrouppricebook.html), CalculationMatrix, CalculationMatrixVersion, [CalculationProcedure](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calculationprocedure.html), [CalculationProcedureVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calculationprocedureversion.html), [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), CampaignMemberExtension, CapitationCareFeeAgreement, CareBarrier, CareBarrierDeterminant, CareBarrierType, CareBenefitVerifyRequest, CareDeterminant, CareDeterminantType, CareDiagnosis, CareEpisode, CareEpisodeDetail, CareFacilityBed, CareFeeScheduleItem, CareGap, CareGapCampaign, CareGapCriteriaResult, CareInterventionType, CareMetricTarget, CareObservation, CareObservationComponent, CareObservationDetail, CarePgmEnrleeStatusPeriod, CarePgmEnrolleeWkOrdStep, CarePgmEnrolleeWorkOrder, CarePgmEnrollmentEvalRslt, CarePgmProvHealthcareProvider, CarePgmTeamMbrRolePeriod, CarePlan, CarePlanActivity, CarePlanActivityDetail, CarePlanDetail, CarePlanTemplate, CarePlanTemplateBenefit, CarePlanTemplateGoal, CarePlanTemplateProblem, CarePractnFacilityAppt, CarePreauth, CarePreauthItem, CareProcessingError, CareProgram, CareProgramAssistance, CareProgramCampaign, CareProgramDetail, CareProgramEligibilityRule, CareProgramEnrollee, CareProgramEnrolleeProduct, CareProgramEnrollmentCard, CareProgramGoal, CareProgramProduct, CareProgramProvider, CareProgramSite, CareProgramSiteContract, CareProgramStatusPeriod, CareProgramTeamMember, CareProviderAdverseAction, CareProviderFacilitySpecialty, CareProviderSearchableField, CareRegisteredDevice, CareRequest, CareRequestDrug, CareRequestExchangeInfo, CareRequestExtension, CareRequestItem, CareRequestReviewer, CareRequestSupportingCntnt, CareService, CareServiceVisit, CareServiceVisitPlan, CareSiteIstgrSearchableFld, CareSpecialty, CareSpecialtyTaxonomy, CareTaxonomy, CareTeam, [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), CaseEpisode, CaseFileProcessExecution, CaseGeneratedSummary, [CaseParticipant](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-caseparticipant.html), CaseProceeding, CaseProceedingComplaint, CaseProceedingInfraction, CaseProceedingParticipant, CaseProceedingResult, CaseProgram, CaseRelatedSubject, CaseServiceProcessExtension, CaseTeamMemberProgram, CaseTroubleTicket, CategorizedCareFeeAgreement, [CertDisposalOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-certdisposalorderlineitem.html), [CertificateOfDisposal](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-certificateofdisposal.html), [ChangeRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequest.html), ChangeRequestConflict, [ChannelProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-channelprogram.html), [ChannelProgramLevel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-channelprogramlevel.html), Claim, ClaimCase, ClaimCovPaymentAdjustment, ClaimCovReserveAdjustment, ClaimCoverage, ClaimCoveragePaymentDetail, ClaimCoverageReserveDetail, ClaimItem, ClaimItemRelatedObject, ClaimParticipant, ClaimPaymentSummary, ClaimPayoutPlan, ClaimRecovery, ClaimReserveAdjustment, ClaimTeamMember, CleanEnergyProject, ClimateChgEmssnFincSummary, ClimateChgRiskOppSummary, ClinicalAlert, ClinicalDetectedIssue, ClinicalDetectedIssueDetail, ClinicalEncounter, ClinicalEncounterDiagnosis, ClinicalEncounterFacility, ClinicalEncounterIdentifier, ClinicalEncounterProvider, ClinicalEncounterReason, ClinicalEncounterSvcRequest, ClinicalMeasure, ClinicalMeasureCriteria, ClinicalMeasureCriteriaGrp, ClinicalServiceRequest, ClinicalServiceRequestDetail, CmplControlParticipant, CmplCtrlVerTestExecution, CmplIssueCmplAudit, CmplIssueCmplPlcyVer, CmplIssueControlVer, CmplIssueRegulationVer, CmplIssueRiskAssoc, CmplPolicyParticipant, CmplValidationProcdVer, CmplValidationProcedure, CmplVldProcdParticipant, CodeSetRelationship, CollectionPlan, CollectionPlanItem, CollectionPlanMilestone, CollectionPlanReason, [CommSubscriptionConsent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commsubscriptionconsent.html), [CommissionSchedule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commissionschedule.html), [CommissionScheduleAssignment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commissionscheduleassignment.html), CommissionStatement, CommissionStatementLineItem, CompPlcyCommsRecipient, CompPlcyCommsResponse, Competency, CompetencyRelatedObject, CompiledProduct, [ComplaintCase](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-complaintcase.html), [ComplaintParticipant](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-complaintparticipant.html), ComplianceAudit, ComplianceAuditPolicyClause, ComplianceAuditRegClause, ComplianceAuditRisk, ComplianceControl, ComplianceControlVersion, ComplianceEvidRqstArtifact, ComplianceEvidenceArtifact, ComplianceEvidenceRequest, ComplianceIssue, CompliancePlcyClauseVersion, CompliancePolicy, CompliancePolicyClause, CompliancePolicyComms, CompliancePolicyVersion, ComplianceStatementDef, ComplianceTest, CondIntrctnHlthRskAdjFctr, ConstituentRole, ContactContactRelation, ContactEncounter, ContactEncounterParticipant, ContactPointBestContactTime, ContactPointSocial, ContactProfile, [ContactRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactrequest.html), ContentLink, ContentSource, [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html), ContractDocVerContentDoc, ContractDocVersionSection, ContractDocumentVersion, ContractGroupPlan, ContractGroupPlanGroupClass, [ContractLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contractlineitem.html), ContractPaymentAgreement, CostBook, CostBookEntry, CostCenter, [Coupon](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-coupon.html), CourseCreditTransferAppln, CourseEquivalency, CourseOffering, CourseOfferingParticipant, CourseOfferingPtcpResult, CourseOfferingRelationship, CourseOfferingRgstrTimeline, CourseOfferingSchedule, CourseOfferingScheduleTmpl, CourseOfrPtcpActvtyGrd, CourseOfrgRubricCriterion, CoverageBenefit, CoverageBenefitItem, CoverageBenefitItemLimit, CoverageType, CrbnCreditAlloc, CrbnCreditAllocItem, CrbnCreditDistribution, CrbnCreditProject, CrbnEmssnScopeAlloc, CrbnEmssnScopeAllocVal, [CreditMemo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemo.html), CustodyChainEntry, CustodyItem, CustodyItemRelation, CustodyItemRgltyCodeVio, CustodyVerfcTypeOverride, CustomEntityDataTemplate, CustomerProperty, DataQueryWorkspace, [DealIndirectPartner](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dealindirectpartner.html), DebitMemo, [DelegatedAccount](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-delegatedaccount.html), [DeliveryEstimationSetup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-deliveryestimationsetup.html), DeliveryTask, [DepreciationPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-depreciationplan.html), DesignatedContactAssignment, Deviation, [DevopsActivityLog](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsactivitylog.html), [DevopsEnvDeployment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsenvdeployment.html), [DevopsEnvDeploymentMbr](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsenvdeploymentmbr.html), [DevopsEnvironment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsenvironment.html), [DevopsPipeline](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipeline.html), [DevopsPipelineEnvironment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelineenvironment.html), [DevopsPipelineStage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelinestage.html), [DevopsPipelnStgProm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelnstgprom.html), [DevopsPipelnStgPromWkItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelnstgpromwkitem.html), [DevopsProject](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsproject.html), DevopsProjectEnvironment, [DevopsProjectPipeline](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsprojectpipeline.html), [DevopsRequestInfo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsrequestinfo.html), DiagnosticSummary, DiagnosticSummaryDetail, DifferentialShift, DigitalSignatureRequest, DigitalVerfSetupDetail, DigitalVerification, DigitalVerificationSetup, Disclosure, DisclsReportingPeriod, DiseaseDefinition, DiseaseDefinitionCondition, DiseaseDefinitionCriteria, DiseaseInvestigation, DiseaseInvestigationCase, DiseaseOutbreak, [DisposalOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-disposalorder.html), [DisposalOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-disposalorderlineitem.html), Dispute, DisputeItem, DisputeItemArbitration, DisputeItemMerchantAlert, DistributorAuthorization, DivrsEquityInclSum, DocChkItemValidatedTarget, DocClauseSetAsmtQstn, DocTemplateSectionCondition, [DocumentChecklistItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-documentchecklistitem.html), DocumentClause, DocumentClauseSet, DocumentDecisionRequirement, DocumentEnvelope, DocumentExtractionRqstStep, [DocumentRecipient](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-documentrecipient.html), DocumentTemplate, DocumentTemplateContentDoc, DocumentTemplateSection, DocumentTemplateToken, DonorGiftConcept, DonorGiftConceptOpportunity, DonorGiftSummary, EconomicPerformanceSum, EducCharReqAssignment, EducCharReqRelationship, EducCharRequirement, EducCharacteristicAssignment, EducCharacteristicType, EducInstSearchableProfile, EducInstitutionOffering, EducationalCharacteristic, EducationalInfoRequest, ElectrLifecyclEmssnFctrSet, ElectricityEmssnFctrSet, EmissionsActivity, EmissionsAllocation, EmissionsForecastFact, EmpBenefitSummary, [Employee](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-employee.html), EmployeeDemographicSum, EmployeeDevelopmentSum, Employment, EmploymentCompensationSummary, EmploymentOffer, EmploymentOfferVettingEval, EmssnRdctnCommitment, EmssnReductionTarget, EnablementCoaching, EnablementCoachingAttendee, EnablementCoachingSession, EnergyAttrCertCredit, EnergyAttrCertPurchase, EnergyAttrCreditDstr, EnergyServiceAgreement, EnergyServiceAgreementItem, EngagementAttendee, EngagementInteraction, EngagementTopic, EnrollmentEligibilityCriteria, [Entitlement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-entitlement.html), EnvironmentalRisk, EstimatedExpense, EstimatedExpensePtcpAlloc, EstmtEnergyUseCriteria, EstmtEnergyUseJobRun, EstmtExpenseFundingSource, EventMgmtAggregationSpec, EventMgmtFairMarketValue, EventMgmtParticipantRole, EventMgmtParticipantType, EventMgmtPtcpTypeRoleMap, EventMgmtResourceRequest, EventMgmtRule, EventMgmtRuleCondition, EventMgmtRuleGroup, EventMgmtRuleGrpAsgnRule, EventMgmtStatus, EventMgmtSvcSpclzn, EventMgmtSvcSpclznTier, EventPlan, EventPlanBudget, EventPlanItem, EventPlanParticipant, EventPlanProduct, EventPlanSubject, EventPlanSvcSpclzn, EventPlanTerritory, Examination, [Expense](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expense.html), ExpenseFundingSource, ExpenseParticipant, [ExpenseReport](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expensereport.html), [ExpenseReportEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expensereportentry.html), ExpenseType, Expert, ExpertEventMgmtSvcSpclzn, ExpertSubject, ExpressionSet, ExpressionSetVersion, ExternalAssessmentDefinition, ExternalLearning, ExternalLearningPtcpResult, ExternalPricingKeyValTier, ExternalPricingKeyValue, ExtlPtcpRsltLrnrPgmRqmt, FinAssetPortfolioTgtAlloc, FinancialAccount, FinancialAccountAddress, FinancialAccountBalance, FinancialAccountFee, FinancialAccountMilestone, FinancialAccountParticipant, FinancialAccountParty, FinancialAccountStatement, FinancialAccountTransaction, FinancialCustodian, FinancialCustodianAdvisor, FinancialDeal, FinancialDealAsset, FinancialDealBid, FinancialDealInteraction, FinancialDealParty, FinancialDealProduct, FinancialGoal, FinancialSecurity, FinclAcctPtyFinclAsset, FinclDealInteractionSummary, Fleet, FleetAsset, FleetParticipant, FlowOrchestrationInstRelaObj, Formulary, FormularyItem, FrgtHaulingEmssnFctr, FrgtHaulingEnrgyUse, FtestAccountChild, FtestChild, FtestGrandChild, FtestMain, [FulfillmentOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfillmentorder.html), FulfillmentStep, FulfillmentStepDefinition, FulfmtRoutgSpec, FulfmtRoutgSpecLocation, FulfmtRoutgSpecProduct, FundTransferRequest, FundingAward, FundingAwardAmendment, FundingAwardParticipant, FundingAwardRequirement, FundingAwardRqmtSection, FundingDisbursement, FundingOppParticipant, FundingOpportunity, GRNItemBatchUnusableQtyDtl, GRNItemProductionBatch, GRNItemSerializedProduct, GRNItemUnusableQtyDetail, GeneralLedgerAccount, GeneralLedgerAcctAsgntRule, GeneratedDocument, GeneratedDocumentSection, GeneratedWaste, GenericVisitTask, GenericVisitTaskContext, [GeolocationBasedAction](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-geolocationbasedaction.html), GiftActuarialEntry, GiftAgreement, GiftBatch, GiftCmtChangeAttrLog, GiftCommitment, GiftCommitmentSchedule, GiftDefaultDesignation, GiftDefaultSoftCredit, GiftDesignation, GiftEntry, GiftRefund, GiftSoftCredit, GiftStewardship, GiftStewardshipActivity, GiftTransaction, GiftTransactionDesignation, GiftTribute, GiftValueForecast, GnrcVstKeyPerformanceInd, GnrcVstTaskContextRelation, [Goal](https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-goal.html), GoalAssignment, GoalAssignmentDetail, GoalDefinition, GoalDefinitionProduct, GoodsReceivedNote, GoodsReceivedNoteItem, GovtFinancialAsstSum, GratefulPersonInvolvement, GroundTravelEmssnFctr, GroundTravelEnrgyUse, GroupCensus, GroupCensusMember, GroupCensusMemberPlan, GroupClass, GroupClassContribution, GrpCensusGrpClassSummary, GrpCensusMbrPlanSurcharge, HealthCondition, HealthConditionDetail, HealthRiskEvalDetail, HealthRiskEvalOutcome, HealthRiskEvaluation, HealthcareFacility, HealthcareFacilityNetwork, HealthcarePayerNetwork, HealthcarePractitionerFacility, HealthcareProvider, HealthcareProviderNpi, HealthcareProviderService, HealthcareProviderSpecialty, HealthcareProviderTaxonomy, HealthcareServiceDetail, HierCondHlthRskAdjFctr, HlthCareProvTreatedCondition, HotelStayEmssnFctr, HotelStayEnrgyUse, ITSrvcsConfigItemRela, ITSrvcsConfiguredItem, ITSrvcsIncdRelaCnfigItm, IdentityDocument, [Image](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-image.html), ImpactRiskOpportunity, ImpactRiskOpportunityScore, ImpactRiskOpportunityTopic, ImpcRiskOppAssessment, ImpcRiskOppAssessmentTopic, InStoreLocation, [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html), IndexRate, IndividualApplication, [IndividualApplicationItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individualapplicationitem.html), IndividualApplicationTask, IndividualApplicationTaskItem, IndividualApplnParticipant, IndvApplicationTaskParticipant, InflationRate, InfoAuthorizationRequest, InfoLibraryExternalDocument, InformationVerification, Inquiry, InquiryQuestion, InquiryQuestionAnswer, InsBnftEligDefinition, InsContributionPlnGroupCls, InsContributionPlnLineItem, InsPlcyLimit, InsPlcyLimitTracking, InsPolicyAssetRelatedObj, InsPolicyBenefitEligibility, InsPolicyBillingInfo, InsPolicyCoverageBenefit, InsPolicyCoverageNetwork, InsPolicyCvrRelatedObj, InsPolicyPtcpRelatedObj, InsPolicyRelatedObject, InsPolicyTransactionDetail, InsProductClauseVariableMap, InspectionAssessmentInd, InspectionType, InsuranceClaimAsset, InsuranceClause, InsuranceContract, InsuranceContractTrxn, InsuranceContributionPlan, InsurancePolicy, InsurancePolicyAsset, InsurancePolicyCoverage, InsurancePolicyMemberAsset, InsurancePolicyParticipant, InsurancePolicyProductClause, InsurancePolicySurcharge, InsurancePolicyTeamMember, InsurancePolicyTransaction, InsuranceProductClause, InsuranceProfile, InsuranceRatePlan, InsuranceRatePlanCommission, InsuranceRatePlanLineItem, IntakeFormSection, IntakeFormSectionPtcp, IntegratedPlan, IntegrationJobRun, IntegrationProviderDcsnRqmt, IntegrationProviderExecution, Interaction, InteractionAttendee, InteractionRelatedAccount, InteractionSumDiscussedAccount, InteractionSummary, InteropTopic, InteropTopicDetail, InteropTopicFilter, InteropTopicNtfcnResource, InteropTopicSubcrFilter, InteropTopicSubcrParameter, InteropTopicSubscription, InteropTopicSubscriptionDtl, InteropTopicTriggerCriteria, InvCountBatchUnusableQtyDtl, InvCountProdtUnusableQtyDtl, InvItemInstanceReservation, InventoryBatchItemReservation, InventoryCntSerializedProdt, InventoryCountAssessment, InventoryCountPlan, InventoryCountProductItem, InventoryItemPrice, InventoryReplenishmentPolicy, [Invoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoice.html), [InvoiceDocument](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoicedocument.html), InvolvementGroup, InvolvementGroupMember, IssuedCard, JobExpenseType, JobPosition, JobPositionAssignment, JobPositionPayGrade, JobPositionQualification, JobPositionShift, JobPstnRecruitmentRqs, LaborUnion, [LandingPage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-landingpage.html), LandingPageContent, LeadLineItem, LeadPreferredSeller, LearnerAchievement, LearnerAchievementMethod, LearnerPathway, LearnerPathwayItem, LearnerProfile, LearnerProgram, LearnerProgramPlanAdjAsgnt, LearnerProgramRequirement, LearnerProgramRqmtProgress, Learning, LearningAchievement, LearningAchvRequirement, LearningAchvRqmtGrpAsgnt, LearningAchvRqmtPlnAsgnt, LearningCourse, LearningEquivalency, LearningEquivalencyLearning, LearningEqvAchvMapping, LearningFoundationItem, LearningOutcomeItem, LearningOutcomeItemAdj, LearningPathwayTemplate, LearningPathwayTemplateItem, LearningPathwayTmplPgmPlan, LearningPgmPlanAdjSpec, LearningPgmPlanGrpAsgnt, LearningPgmPlanRqmtGroup, LearningProgram, LearningProgramPlan, LearningProgramPlanRqmt, LearningRule, [LegalEntity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-legalentity.html), LegalEntyAccountingPeriod, LifeSciAcctGrpAssignment, LifeSciDocTemplateVersion, LifeSciEmailTemplate, LifeSciEmailTmplFragment, LifeSciEmailTmplRelaFrgmt, LifeSciEmailTmplSnapshot, LifeSciMktProdtCodeSet, LifeScienceDocument, LifeScienceDocumentTemplate, LifeScienceEmail, LifeScienceEmailFragment, [ListEmail](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listemail.html), [LiveAgentSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-liveagentsession.html), [LiveChatTranscript](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechattranscript.html), LoanApplicant, LoanApplicantAddress, LoanApplicantDeclaration, LoanApplicantEmployment, LoanApplicantIncome, LoanApplicationAsset, LoanApplicationFinancial, LoanApplicationLiability, LoanApplicationProperty, LoanApplicationTitleHolder, [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html), [LocationShippingCarrierMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-locationshippingcarriermethod.html), [LocationWaitlistedParty](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-locationwaitlistedparty.html), LoyaltyMembershipLifecycle, LoyaltyPgmGroupMbrRlnsp, LoyaltyPgmPartnerCurrency, LoyaltyPgmPartnerPromotion, LoyaltyPgmPtnrPrepaidPack, LoyaltyProgram, LoyaltyProgramMbrPromotion, LoyaltyProgramMember, LoyaltyProgramMemberCase, [MaintenanceAsset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-maintenanceasset.html), [MaintenancePlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-maintenanceplan.html), ManagedCareProgramPrfm, ManufacturingProgram, [MarketingForm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingform.html), [MarketingLink](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketinglink.html), MarketingLinkContent, [MarketingProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingprogram.html), [MarketingTactic](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingtactic.html), [MarketingTacticTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingtactictemplate.html), MaterialityAssessment, MaterialityMatrixScore, MaterialityStakeholder, MaterialityStkhldrCatg, MaterialityTopic, MaterialityTopicDocClauseSet, MaterialityTopicQstn, MaterialityTopicReference, MdseLimitTrxnSpec, MedReconRecommendation, MedReconStmtRecommendation, MedTherapyStmtReviewIssue, MediaChannel, MediaContentTitle, MediaPrintIssue, MediaTitleAvailAttribute, MediaTitleAvailability, MediaTitleReleaseDate, MediaTitleRevenue, MedicalInsight, MedicalInsightAccount, MedicalInsightGoalDef, MedicalInsightProduct, MedicationAdministration, MedicationAdministrationDtl, MedicationDispense, MedicationReconciliation, MedicationRequest, MedicationStatement, MedicationStatementDetail, MedicationTherapyReview, MedicationTherapyStmtReview, MedicinalIngredient, MeetingPlaybookStage, MemberPlan, MemberPlanCarePlan, MemberPlanMedicationStmt, MentoringProfile, MerchandiseLimit, MerchandiseLimitSpec, MerchandiseLimitTrxn, MerchandisingSection, MergeRequest, [Metric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-metric.html), MfgProgramCpntFrcstFact, MfgProgramForecastFact, MfgProgramVariantFrcstFact, MngEvent, MngEventBudget, MngEventCapacityRsv, MngEventParticipant, MngEventProduct, MngEventPtcpDiscrepancy, MngEventResource, MngEventResourcePreference, MngEventRsrcPtcpRequest, MngEventSession, MngEventSessionParticipant, MngEventSuplProdtAsgnPtcp, MngEventSupplierProduct, MngEventTerritory, MngEventType, MonthlyUsageTrkgDataGap, MultipartyInfoAuthRequest, ObjectStateActionDefinition, ObjectStateDefinition, ObjectStateTransition, ObjectStateTransitionAction, ObjectStateValue, Obligation, Occupation, OccupationGroup, Offer, OfferGroupAssignedOffer, OfferListEmail, OfferProduct, OfferProductCategory, OmniAssessmentTask, OmniProcessAsmtQuestionVer, OmniProcessOmniAsmtTask, OmniScriptSavedSession, [OperatingHoursHoliday](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-operatinghoursholiday.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), OpportunityLineItemRecipient, OpportunityLineItemSchdActual, OpportunityPreferredSeller, OpportunityProductCategory, OrdItmSpecInvTrxnSpec, OrdItmSpecMdseTrxnSpec, [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html), OrderItemSpec, OrderItemSpecRule, OrderItemUsageRsrcGrant, OrderItemUsageRsrcPlcy, OrderSpec, OrderSpecAssortment, OrderSpecOrderItemSpec, [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html), OrderUseRsrcChosenPolicy, OrgIncidentSummary, OrgPaymentPracSummary, OtherComponentTask, OtherEmssnFctrSet, OtherEmssnFctrSetItem, OthrLifecyclEmssnFctrSet, OthrLifecyclEmssnFctrSetItem, OutreachSourceCode, OutreachSummary, OvertimeApprover, OvertimeType, [PartnerFundAllocation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnerfundallocation.html), [PartnerFundClaim](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnerfundclaim.html), [PartnerFundRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnerfundrequest.html), [PartnerMarketingBudget](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnermarketingbudget.html), PartnerStagedData, PartnerUnsoldInvLedger, PartnerUnsoldInventory, PartnershipAgreement, PartnershipPersonPlacement, PartyAppointmentRequest, PartyBusinessRegion, PartyCategory, PartyCertifiedCapacity, [PartyConsent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partyconsent.html), PartyCreditPrflFinclAcct, PartyCreditProfile, PartyCreditProfileAlert, PartyCreditProfileFldVld, PartyCreditProfileInquiry, PartyExpense, PartyExpenseFldVld, PartyFinancialAsset, PartyFinancialAssetLien, PartyFinancialAssetRela, PartyFinancialAssetTerm, PartyFinancialLiability, PartyFinclAssetAddlOwner, PartyFinclAstFldVld, PartyFinclLiabAddlBrwr, PartyFinclLiabFldVld, PartyFundSource, PartyIdentityVerfFldVld, PartyIdentityVerification, PartyIdentityVerificationStep, PartyIncome, PartyIncomeFldVld, PartyPhilanthropicAssessment, PartyPhilanthropicIndicator, PartyPhilanthropicMilestone, PartyPhilanthropicOccurrence, PartyPhilanthropicRsrchPrfl, PartyPrflAddrFldVld, PartyPrflFldVld, PartyProfile, PartyProfileAddress, PartyProfileRisk, PartyProfileRiskFldVld, PartyPublication, PartyRelationshipGroup, PartyRoleRelation, PartySchedulePreference, PartyScreeningStep, PartyScreeningSummary, PartyScrnSumFldVld, PartyWealthSource, PartyWealthSrcRelaRecord, PatientImmunization, PatientImmunizationProtocol, PatientMedicalProcedure, PatientMedicalProcedureDetail, PayGrade, PayGradeStep, PayGradeStepLocation, PayGroup, PayPeriod, PayType, PaymentAdviceInvoiceRecile, PaymentAdviceReconciliation, PaymentCart, PaymentCartItem, PaymentInstrument, [PaymentLink](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentlink.html), PaymentMandate, PaymentRequest, PaymentRequestLine, PcmtEmssnFctrSet, PcmtEmssnFctrSetItem, PercentileBsdCareFeeAgreement, PersonAcademicCredential, PersonAffinity, PersonCompetency, PersonDisability, PersonEducation, PersonEmpFldVld, PersonEmployment, PersonExamination, PersonLifeEvent, PersonLocationAvailability, PersonTrait, PetitionType, PetitionableOutcome, PgmRebateTypBnftMapping, [PickTicket](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pickticket.html), [PickTicketAssignment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pickticketassignment.html), PlanBenefit, PlanBenefitItem, PlannedGift, PlannedGiftAnnuityRate, PlannedGiftPerformance, PltnImpactRiskOppSummary, Polygon, Position, PositionBenefit, PositionPayGrade, PositionQualification, PreliminaryApplicationRef, Presentation, PresentationClickStrmEntry, PresentationContent, PresentationForum, PresentationLinkedPage, PresentationPage, PresentationPageDependency, PresentationPageProduct, PresentationPartyAccess, PreventiveCareAgreement, PriceAdjustmentProductRule, [PriceAdjustmentSchedule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-priceadjustmentschedule.html), [PriceAdjustmentTier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-priceadjustmenttier.html), PriceBookAcademicInterval, PriceBookEntryDerivedPrice, PriceBookPriceGuidance, PriceBookRateCard, [PriceProtectExecLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-priceprotectexeclineitem.html), [PriceProtectionExecution](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-priceprotectionexecution.html), [PriceProtectionTerm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-priceprotectionterm.html), PriceRevisionPolicy, PricingAdjBatchJob, PricingAdjBatchJobLog, PricingApiExecution, PricingProcedureResolution, PricingProcessExecution, PriorLearningEvaluation, [PrivacyHold](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-privacyhold.html), [PrivacyHoldReason](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-privacyholdreason.html), [PrivacyRTBFRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-privacyrtbfrequest.html), [PrivacyRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-privacyrequest.html), [Problem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-problem.html), ProblemDefRelationship, ProblemDefinition, ProblemGoalDefinition, [ProcessException](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-processexception.html), ProdtAttrMappedScope, ProdtAttrScope, ProdtDecompEnrchVarMap, ProdtInvBtchSearchableFld, ProdtSvcCmpnDefPtnrInv, ProdtSvcCmpnDefRelaCausalItm, ProdtSvcCmpnGrpDefCausalItm, ProdtSvcCmpnGrpDefPtnr, ProdtSvcCmpnPreferredPartner, ProdtSvcCmpnWorkType, Producer, [ProducerCommission](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-producercommission.html), ProducerPolicyAssignment, ProducerRelationship, ProducerSplitArngLineItem, ProducerSplitArrangement, ProducerSplitAssignment, ProducerSplitRoleAssignment, [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html), ProductAttributeDefinition, ProductAvlSvcCatalogItem, ProductBatchItemQuantityDtl, [ProductCatalog](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcatalog.html), ProductCatalogQual, ProductCategoryAttribute, ProductCategoryServiceProcess, ProductClassification, ProductClassificationAttr, [ProductComponentGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcomponentgroup.html), ProductComponentGrpOverride, ProductConfigurationRule, [ProductConsumed](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productconsumed.html), ProductCoverage, [ProductDetectedPriceChange](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productdetectedpricechange.html), ProductEmissionsFactor, ProductFaultCode, ProductFee, ProductGuidancePrstDpnd, ProductInvSearchableField, [ProductItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productitem.html), ProductItemAddlTrxn, ProductItemQuantityDetail, ProductItemSpec, ProductItemTrxnSpec, ProductLaborCode, ProductListRate, ProductOverridePathItem, ProductPriceHistoryLog, ProductPriceRange, ProductRampSegment, ProductRelComponentOverride, ProductRelatedMaterial, [ProductRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequest.html), [ProductRequestLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequestlineitem.html), ProductRqmtSpec, ProductRqmtSpecItem, ProductRqmtSpecVersion, [ProductSellingModel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productsellingmodel.html), [ProductServiceCampaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productservicecampaign.html), [ProductServiceCampaignItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productservicecampaignitem.html), ProductSurcharge, ProductSvcCampaignDef, ProductSvcCampaignGrpDef, ProductSvcCmpnDefProdtBtch, [ProductTransfer](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-producttransfer.html), ProductUnitOfMeasure, ProductUsageResourcePolicy, Program, ProgramApplnFormTemplate, ProgramCohort, ProgramCohortMember, ProgramEnrlEligibilityCrit, ProgramEnrollment, ProgramInitiative, ProgramInitiativeEnrl, [ProgramProduct](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-programproduct.html), ProgramRbtTypProdCategory, ProgramRbtTypeAcruSource, ProgramRbtTypeAggrField, ProgramRebateTypEligibility, ProgramRebateTypPayoutSrc, [ProgramRebateType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-programrebatetype.html), ProgramRebateTypeAccrual, ProgramRebateTypeBenefit, ProgramRebateTypeFilter, ProgramRebateTypePayout, ProgramRebateTypeProduct, ProgramRebateTypeReference, ProgramRecommendationRule, ProgramTermApplnTimeline, [Promotion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotion.html), PromotionChannel, PromotionLimit, PromotionLimitUsage, [PromotionMarketSegment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotionmarketsegment.html), PromotionPresentation, PromotionProduct, PromotionProductCategory, [PromotionQualifier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotionqualifier.html), [PromotionSegment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotionsegment.html), [PromotionSegmentBuyerGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotionsegmentbuyergroup.html), [PromotionSegmentSalesStore](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotionsegmentsalesstore.html), [PromotionTarget](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotiontarget.html), [PromotionTier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotiontier.html), ProviderAcctProductInfo, ProviderAcctTerritoryInfo, ProviderActivityGoal, ProviderActivityGoalLimit, ProviderActivityGoalMeasure, ProviderActvtyPlanAdjusment, ProviderAffiliation, ProviderAffiliationProduct, ProviderNetworkContract, ProviderNetworkTier, ProviderOffering, ProviderSampleLimit, ProviderSmplLmtTmplAssignment, ProviderVisit, ProviderVisitDtlProductMsg, ProviderVisitMarketingItem, ProviderVisitProdDetailing, ProviderVisitProdDiscussion, ProviderVisitRqstSample, PrstCntntUsageSummary, PrvdAccountTerritorySummary, PrvdActvtyGoalMeasureProdt, PrvdActvtyPlanAdjProdt, PrvdEngmtComplianceCycle, PrvdVstSmplDlvrReceipt, PrvdVstSmplDlvrReceiptItem, PrvdVstSmplLmtDiscrepancy, PrvdVstSmplLmtTransaction, PtnrInvItmRecon, PtnrInvItmReconTrace, PtnrInvRecon, PtyCrPrflFinclAcctActvty, PtyFinclAstAddOwnrFldVld, PtyFinclAstLienFldVld, PtyFinclLiabAddBrwrFldVld, [PublicComplaint](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-publiccomplaint.html), PublicProgram, PulseCheck, PulseCheckTemplate, PurchaseOrder, PurchaseOrderItem, [PurchaseQuantityRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-purchasequantityrule.html), PurchaserPlan, PurchaserPlanCareProgram, QuotLineItmUsageRsrcPlcy, QuotLineItmUseRsrcGrant, QuotUseRsrcChosenPolicy, [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html), QuoteLineItemGroupClass, QuoteLineItemInsProductClause, QuoteLineItemRelatedObject, QuoteLineRecipientPrice, RateAdjustmentByAttribute, RateAdjustmentByTier, RateCard, RateCardEntry, RatingFrequencyPolicy, RatingRequest, RatingRequestBatchJob, RebateClaim, RebateClaimAdjustment, RebateMemberAggregateItem, RebateMemberClaimAggregate, RebateMemberProductAggregate, RebatePartnerSpecialPrcTrm, RebatePayment, RebatePayoutAdjustment, RebatePayoutSnapshot, RebatePgmMbrAcruAdjustment, RebateProgram, RebateProgramAccrualPeriod, RebateProgramActionableList, RebateProgramMember, RebateProgramMemberAccrual, RebateProgramMemberPayout, RebateProgramPayoutPeriod, RebatePtnrSpclPrcTrmBnft, ReceivedDocument, ReceivedDocumentType, RecordAlert, RecordAlertActionableTarget, RecruitmentContentSection, RecruitmentPosting, RecruitmentPostingCntntSect, RecruitmentRequisition, RecruitmentRequisitionLoc, RecruitmentRequisitionPtcp, ReferenceDataLoadLog, Referral, RefrigerantEmssnFctr, RegAuthorizationTypeProduct, RegClCmplControlVer, RegClCmplPlcyClVer, RegltClaimStatement, RegltClaimStatementGeoCtry, RegltCntnt, RegltCntntAnnotation, RegltCntntAnnotationCmnt, RegltCntntClaimStatement, RegltCntntDesignatedRole, RegltCntntDsgtRoleAssignee, RegltCntntEngmtChannelType, RegltCntntGeoCountry, RegltCntntProcess, RegltCntntProcessStatus, RegltCntntProduct, RegltCntntRendition, RegltCntntRole, RegltCntntShareActionTgt, RegltCntntSharingAction, RegltCntntStatus, RegltCntntType, RegltCntntTypeRole, RegltCntntTypeRoleAssignee, RegltCntntVersion, Regulation, RegulationClause, RegulationClauseVersion, RegulationIngestedData, RegulationParticipant, RegulationVersion, RegulatoryAuthority, RegulatoryAuthorizationType, RegulatoryCode, RegulatoryCodeAssessmentInd, RegulatoryCodeViolation, RegulatoryTrxnFee, RegulatoryTrxnFeeItem, ReinsAgreementLineItem, ReinsPolicyBordereauFact, ReinsProtocolProdtComponent, ReinsuranceAgreement, ReinsuranceProtocol, ReinsuranceProtocolAgreement, RelaAnlssNode, RelaAnlssNodeRela, RelaAnlssNodeRelaEvid, RelaAnlssSource, RelationshipAnalysis, Release, RentalCarEmssnFctr, RentalCarEnrgyUse, ReportedConsumption, Repossession, RepossessionActivity, RepossessionItem, RepossessionItemCost, RepossessionItemCostDetail, RepossessionItemProcessingHold, RepossessionItemUser, RepossessionItemVendor, RepossessionItmProcHld, RepossessionNoticeLog, RepossessionNoticeRule, RequestForProposal, RequestForProposalOpp, RequestForProposalTeamMbr, ResearchStdyCmprGroupCndt, ResearchStdyCndtStatusPrd, ResearchStdyRandomization, ResearchStdySearchableField, ResearchStudy, ResearchStudyCandidate, ResearchStudyCmprGroup, ResearchStudyProtocolInfo, ResearchStudyRelation, ResearchStudyRndmBlockSlot, ResidentialLoanApplication, [ResourceAbsence](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-resourceabsence.html), ResourceCallOut, ResourceCallOutAssignment, ResourceCallOutAttempt, ResourceCallOutRequirement, RestrictedParty, RetailLocationGroup, RetailStore, RetailStoreGroupAssignment, RetailStoreKpi, RetailVisitKpi, [ReturnOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorder.html), [ReturnOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorderlineitem.html), RightsQuote, RightsQuoteLineItem, RightsQuoteLineMediaTitle, Risk, RiskBusinessOpsProcess, RiskCmplCtlVersion, RiskEvalSurveyInvt, RiskEvaluation, RiskParticipant, RiskPolicyClauseVersion, RiskRegClauseVersion, RiskRelatedScope, RiskScenario, RiskScopeType, Route, RsrchStdyRandomizationBlock, RsrchStdyRandomizationCrit, [SOSSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sossession.html), SalesAgreement, [SalesContractLine](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salescontractline.html), SalesContractLineItem, SampleRequest, SampleRequestItem, ScheduleBrdcstApptResource, ScheduleBroadcast, ScheduleBroadcastAppointment, ScheduleBroadcastTerritory, SchedulingWorkspace, SchedulingWorkspaceTerritory, Scope3CrbnFtprnt, Scope3EmssnSrc, Scope3PcmtItem, Scope3PcmtSummary, SearchableReferenceDocument, SecuritiesHolding, SellerProduct, SequenceGapReconciliation, SequencePolicy, [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html), ServiceAppointmentAsset, ServiceAppointmentDependency, ServiceAppointmentGroup, [ServiceContract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecontract.html), [ServiceCrew](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecrew.html), [ServiceCrewMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecrewmember.html), ServiceInfoRequestDetail, ServiceInfoRequestOperation, ServiceInfoRespOvrideOpt, ServiceInfoRespResourceUrl, ServiceInfoRespSuggestion, ServiceInfoResponseAction, ServiceInfoResponseCoverage, ServiceInfoRqstOpOutcome, ServiceInformationRequest, ServiceInformationResponse, ServiceOutage, ServiceOutageIncident, ServiceOutageServicePoint, ServicePoint, [ServiceRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicerequest.html), [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html), ServiceResourceCostRule, ServiceResourceLeaveBalance, [ServiceScheduleRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceschedulerequest.html), ServiceTerritoryRelationship, SharedSavingPaymentAgreement, [Shift](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shift.html), [ShiftAllocationRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shiftallocationrequest.html), [ShiftPattern](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shiftpattern.html), [ShiftPatternEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shiftpatternentry.html), [Shipment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipment.html), [ShipmentItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipmentitem.html), [ShippingCarrier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingcarrier.html), [ShippingCarrierMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingcarriermethod.html), SignatureTask, SignatureTaskLineItem, SocialContributionSum, [Solution](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-solution.html), [SourceCodeRepoProvider](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sourcecoderepoprovider.html), [SourceCodeRepository](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sourcecoderepository.html), [SourceCodeRepositoryBranch](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sourcecoderepositorybranch.html), Specimen, Sprint, SrvcMgmntRecEvntAsgnt, StageTransitionEntry, StandardCareFeeAgreement, StgTrnsUndwrEvaluation, StnryAssetAnnualFact, StnryAssetCrbnFtprnt, StnryAssetCrbnFtprntItm, StnryAssetEnrgyUse, StnryAssetEnvrSrc, StnryAssetWaterActvty, StnryAssetWaterFtprnt, StnryAssetWtrFtprntItm, StockRotExecItem, StockRotationExecution, StoreActionPlanTemplate, StoreAssortment, StoreProduct, Subject, SubjectAssignment, SubjectMaterialTemplate, SubjectProduct, SuccessTeam, SuggestedAssessmentDef, SuggestedAssessmentReason, SupplementalCompensation, [Supplier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-supplier.html), SupplierProduct, SupplierProductLocation, SupplierProductRelation, Surcharge, SurveyQstnResponseOffline, [SurveyQuestion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyquestion.html), SurveyResponseOffline, SustainabilityCredit, SustainabilityPurchase, SustainabilityScorecard, SustainabilityStakeholder, SustainabilityTask, SustainabilityTaskGroup, SustnMaterialUseSummary, SvcInfoRelatedQuestionnaire, SvcInfoRespCoverageDetail, SvcSchdRequestTerr, TagCategory, TaxDisclosureSummary, Team, TeamMember, TelemetryActionRelatedProcess, Term, TerrGeoAssignmentRule, TerrProvAffilAssignRule, TerritoryAccountScore, TerritoryAcctProdMsgScore, TerritoryAcctRcmdAction, TerritoryBusinessPlan, TerritoryContentTmplAsgnt, TerritoryProdtQtyAllocation, TerritoryUserDowntime, [TimeSheet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-timesheet.html), [TimeSheetEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-timesheetentry.html), TimeSheetEntryItem, TimeSheetValidationError, TimeSheetWageTypeSummary, Tour, TourTemplate, TrackedCommunication, TrackedCommunicationDetail, TradeDgtSgnSpecSet, TradeScheme, TrainingCourseParticipant, TransactionUsageEntitlement, TransitTime, [TravelMode](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-travelmode.html), TrdeMobPrcCalcSchm, TrdeMobPrcCalcSchmDter, TrdeMobPrcCalcSchmStep, TrdeMobPrcKeyAttribute, TrdeMobPrcKeyType, TrdeMobPrcSpec, TrdeMobPrcSrchStrategy, TrdeMobPrcSrchStrtgyStp, TrnCourse, UnderwritingRule, UnderwritingRuleGroup, UnitOfMeasureConversion, UsageBillingPeriodItem, UsageCmtAssetRelatedObj, UsageCommitmentPolicy, UsageEntitlementAccount, UsageEntitlementBucket, UsageEntitlementEntry, [UsageImpactFactor](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-usageimpactfactor.html), [UsageImpactGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-usageimpactgroup.html), [UsageImpactGroupFactor](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-usageimpactgroupfactor.html), [UsageImpactGroupPgmMeasure](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-usageimpactgrouppgmmeasure.html), [UsageImpactGroupVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-usageimpactgroupversion.html), UsageOveragePolicy, UsageRatableSumCmtAssetRt, UsageRatableSummary, UsageResourcePolicy, UsageSummary, UserEsignVendorIdentifier, UserFinancialAuthority, [UserLocationAssignment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userlocationassignment.html), UserReaction, Vehicle, VehicleAssetCrbnFtprnt, VehicleAssetEmssnSrc, VehicleAssetEnrgyUse, VehicleUserAssignment, VendorProject, VettingEvaluation, VideoCallPtcpRequest, VideoCallPtcpSession, ViolationEnforcementAction, ViolationType, ViolationTypeAssessmentInd, Visit, VisitedParty, VolunteerInitiative, VolunteerProject, Waitlist, WaitlistParticipant, [WarrantyTerm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-warrantyterm.html), WarrantyTermCoverage, WasteFootprint, WasteFootprintItem, WatchlistedLearner, WebCartActivity, WebCartDocument, [WebStoreMessageContent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstoremessagecontent.html), [WebStorePricebook](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstorepricebook.html), [WorkCoaching](https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-workcoaching.html), [WorkGoal](https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-workgoal.html), [WorkItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workitem.html), [WorkItemComponent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workitemcomponent.html), WorkItemComponentList, [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html), WorkOrderDiagnosis, [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html), WorkOrderLineItemPayerCtrb, WorkOrderResourceCallOut, WorkOrderSource, [WorkPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workplan.html), [WorkPlanSelectionRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workplanselectionrule.html), [WorkPlanTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workplantemplate.html), [WorkPlanTemplateEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workplantemplateentry.html), WorkProcedure, WorkProcedureStep, WorkReport, WorkReportLineItem, [WorkStep](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workstep.html), [WorkStepTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worksteptemplate.html), WorkTypeAssetType, WorkTypeCareSpecialty, WorkTypeCodeSetBundle, WorkTypeExtension, WorkTypeGroupRole, WorkTypeStep, WorkTypeStepLdTimeOvride, WorkerCompCoverageClass, WstDispoEmssnFctrSet, WstDispoEmssnFctrSetItm, YearlyUsageTrkgDataGap

### ReplyToEmailMessageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 26.0
- **Description:** ID of the inbound or outbound email message the current email message is a reply to. It’s not possible to reply to a message whose `Status` is `Draft`.

This is a relationship field.

This is only set for Case related Email replies at setup.
- **Relationship name:** ReplyToEmailMessage
- **Relationship type:** relationship
- **Refers to:** [EmailMessage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailmessage.html)

### Source

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0
- **Description:** When Sync Email as Salesforce Activity is enabled, this value reflects from where the email was captured automatically.
- **Possible values:**
  - **Einstein Activity Capture** — Einstein Activity Capture — Captured as an entire email message by Einstein Activity Capture.
  - **Einstein Activity Capture Limited** — Einstein Activity Capture Limited — Captured as a header-only email by Einstein Activity Capture. The sender, recipients, date, and time of the message were captured, not the subject or body.
  - **Email Integration App Manual** — Email Integration App Manual
  - **Migrated Captured Email** — Migrated Captured Email
  - **Migrated Captured Email Header Only** — Migrated Captured Email Header Only

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the email.

The `Status` field is mostly read-only. You can change the status only from `New` to `Read`.

For emails not sent as part of a case, only the status `3` (Sent) is valid.
- **Possible values:**
  - **0** — 0
  - **1** — 1
  - **2** — 2
  - **3** — 3
  - **4** — 4
  - **5** — 5

### Subject

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The subject line of the email.

You can’t send emails unless at least one of these fields has content.

- Subject field
- HTML Body or Text Body field

As the sender, you can provide the content, or it can be automatically inserted using predefined values. An email template can also include the content for these fields.

### TextBody

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The body of the email, in plain text format. If `TextBody` isn’t set, then it’s extracted from `HtmlBody`.

You can’t send emails unless at least one of these fields has content.

- Subject field
- HTML Body or Text Body field

As the sender, you can provide the content, or it can be automatically inserted using predefined values. An email template can also include the content for these fields

### ThreadIdentifier

- **Type:** string
- **Properties:** Create, Filter, idLookup, Nillable, Sort, Update
- **Introduced:** API version 39.0
- **Description:** The ID of the email thread the email message belongs to. This field is used by features that sync emails directly from an inbox into Salesforce. This field is not used by On-Demand Email-to-Case.

### ToAddress

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** A string array of email addresses for recipients who were sent the email message. Include only email addresses that aren’t associated with Contact, Lead, or User records in Salesforce. If the recipient is a contact, lead, or user, add their ID to the `ToIds` field instead of adding their email address to the `ToAddress` field. Then the email message is automatically associated with the contact, lead, or user.

You can’t send emails unless there’s at least one recipient.

### ValidatedFromAddress

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 38.0
- **Description:** A picklist value with either the sender's address, org-wide email addresses, or Email-to-Case routing address. The email address must be verified. If the sender’s email address is used, the sender must be the current user.

`ValidatedFromAddress` isn’t suitable for use in Group By or Sort By statements. Use `FromAddress` instead.

## Usage

EmailMessage is limited to 50 custom fields.

If your org uses Email-to-Case, a case is created when an email is sent to one of your company’s addresses. The email, which is related to the case by the `ParentID` field, is stored as an EmailMessage record. When users view the email, they see the EmailMessage record.

If your org uses Enhanced Email, each email is stored as an EmailMessage record and a Task record. When users view an email, they see the EmailMessage record.

**note:** In an org with Email-to-Case enabled, an inbound (Incoming = true) email with case as the parent record won’t create a task automatically. This functionality respects the Create Task from Email setting for each Email-to-Case routing address.

If you would like to change the recipients or contents of an outbound email, don’t use automation tools, like Flows or Apex triggers, to update EmailMessage records. Unless they are for a draft, updates to EmailMessage records will not be reflected in the actual sent email. To update an email’s data before it’s sent, use Quick Action predefined values or a [QuickActionDefaultsHandler](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_QuickAction_QuickActionDefaultsHandler.htm).

When a Flow creates an EmailMessage with set values in the audit fields (like CreatedBy and CreatedDate), any FeedItem automatically created for that EmailMessage will not share the same audit field values.

## Sample Code—Apex

This sample logs email activity in Salesforce.

```
// if EnhancedEmail Perm is not enabled, continue logging the email as a task

// if EnhancedEmail Perm is enabled, create an EmailMessage object
EmailMessage emailMessage = new EmailMessage();
emailMessage.status = '3'; // email was sent
emailMessage.relatedToId = '006B0000003weZGIAY'; // related to record e.g. an opportunity
emailMessage.fromAddress = 'sender@example.com'; // from address
emailMessage.fromName = 'Dan Perkins'; // from name
emailMessage.subject = 'This is the Subject!'; // email subject
emailMessage.htmlBody = '<html><body><b>Hello</b></body></html>'; // email body
// Contact, Lead or User Ids of recipients
String[] toIds = new String[]{'003B000000AxcEjIAJ'}; 
emailMessage.toIds = toIds;
// additional recipients who don’t have a corresponding contact, lead or user id in the Salesforce org (optional)
emailMessage.toAddress = 'emailnotinsalesforce@toexample.com, anotherone@toexample.com';
insert emailMessage; // insert

// Add Email Message Relation for id of the sender
EmailMessageRelation emr = new EmailMessageRelation();
emr.emailMessageId = emailMessage.id;
emr.relationId = '005B0000003qHvOIAU'; // user id of the sender
emr.relationType = 'FromAddress';
insert emr;
```

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [EmailMessageChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

