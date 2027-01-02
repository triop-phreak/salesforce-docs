---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea6943741940d1bd7684dbd6ca7851b3769c07b68fd33492f415ed2b96e99f47
title: SurveySubject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-surveysubject.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveysubject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d36ace3a8b47232897cc8dfecba06257ee45771c1eeeac821546343f9191e8d3
products:
  - Salesforce Platform
---
# SurveySubject

Represents a relationship between a survey and another object, such as an account or a case.

## Version

Introduced in API version 44.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the SurveySubject record.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Unique identifier of the SurveyInvitation object or SurveyResponse object that is associated with this survey-object relationship.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [SurveyInvitation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyinvitation.html), [SurveyResponse](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyresponse.html)

### SubjectEntityType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Object that the survey is associated with. Possible values include:

- `Account`
- `Asset`
- `Banker`
- `BranchUnit`
- `BranchUnitBusinessMember`
- `BranchUnitCustomer`
- `BusinessLicenseApplication`
- `BusinessMilestone`
- `Campaign`
- `CareProgram`
- `Case`
- `Claim`
- `ClaimParticipant`
- `Contact`
- `Employee`
- `Event`
- `Incident`
- `IndividualApplication`
- `InsurancePolicy`
- `InsurancePolicyParticipant`
- `Lead`
- `LearningItemSubmission`—Available in API version 58.0 and later.
- `LiveChatTranscript`
- `LoyaltyProgram`
- `LoyaltyProgramMember`
- `LoyaltyProgramPartner`
- `MaterialityStakeholder`
- `MessagingSession`
- `Opportunity`
- `Order`
- `PersonalLifeEvent`
- `Producer`
- `Product2`
- `Promotion`
- `RebateProgram`
- `RetailStore`
- `ServiceAppointment`
- `ServiceResource`
- `Solution`
- `Task`
- `TransactionJournal`
- `User`
- `VideoCall`
- `Visit`
- `VoiceCall`
- `VolunteerProject`
- `WorkOrder`
- Custom Objects

### SubjectId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the object that’s associated with the survey.
- **Relationship name:** Subject
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [AccountPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplan.html), [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html), Banker, BranchUnit, BranchUnitBusinessMember, BranchUnitCustomer, BusinessLicenseApplication, BusinessMilestone, [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), CareProgram, [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), Claim, ClaimParticipant, [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), CustomEntityDataTemplate, [Employee](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-employee.html), [Event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.html), [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html), IndividualApplication, InsurancePolicy, InsurancePolicyParticipant, [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [LearningItemProgress](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-learningitemprogress.html), [LearningItemSubmission](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-learningitemsubmission.html), LifeSciMarketableProduct, [LiveChatTranscript](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechattranscript.html), LoyaltyProgram, LoyaltyProgramMember, LoyaltyProgramPartner, MaterialityStakeholder, [MessagingSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingsession.html), MngEvent, [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html), PersonLifeEvent, Producer, [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html), [Promotion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotion.html), RebateProgram, RetailStore, [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html), [ServiceRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicerequest.html), [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html), [Solution](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-solution.html), [Task](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-task.html), [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html), TransactionJournal, [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html), [VideoCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocall.html), Visit, [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html), VolunteerProject, [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html)

### SurveyId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Unique identifier of the survey that’s associated with the record that’s represented by `SubjectId`.
- **Relationship name:** Survey
- **Relationship type:** relationship
- **Refers to:** [Survey](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-survey.html)

### SurveyInvitationId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** Unique identifier of the survey invitation that's associated with another object.
- **Relationship name:** SurveyInvitation
- **Relationship type:** relationship
- **Refers to:** [SurveyInvitation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyinvitation.html)

### SurveyResponseId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** Unique identifier of the survey response that's associated with another object.
- **Relationship name:** SurveyResponse
- **Relationship type:** relationship
- **Refers to:** [SurveyResponse](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyresponse.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SurveySubjectChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

