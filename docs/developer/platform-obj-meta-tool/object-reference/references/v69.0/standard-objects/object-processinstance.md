---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70259fc7471837c15cf0628fb43a5cf84ff1b3fa8b93425af8482171c5b45fc1
title: ProcessInstance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-processinstance.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-processinstance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 252571c4c28373cb318047d9ace096782ba1c217de3030f2e96d8de889418f50
products:
  - Salesforce Platform
---
# ProcessInstance

Represents an instance of a single, end-to-end approval process. Use this and the node, step, and workitem process instance objects to create approval history reports.

For approval process instances that were completed before the Summer '14 rollout, all Process Instance fields are automatically populated, with one exception: `CompletedDate` is never populated for approval process instances that were completed before January 1, 2013. For approval process instances that were pending during the Summer '14 rollout, all ProcessInstance fields are automatically populated, with two exceptions: `CompletedDate` and `LastActorId` are populated only after the approval process instance is complete.

**note:** Exceptions apply to approval history data retrieved with this object and are available only via SOAP API. For each approval process instance that was pending when Summer '14 became available for your organization, some field values are never populated or are populated only after the rollout. Other fields are populated only after the approval process instance is next acted upon—such as when a user approves, rejects, or reassigns an approval request—after the Summer '14 rollout.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### CompletedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The completion date and time of the approval process. The `ElapsedTimeDay, ElapsedTimeHours`, and `ElapsedTimeMinutes` field values are calculated using `CompletedDate`.

### ElapsedTimeInDays

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The total elapsed time in days between when the approval process instance was started and now.

### ElapsedTimeInHours

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The total elapsed time in hours between when the approval process instance was started and now.

### ElapsedTimeInMinutes

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The total elapsed time in minutes between when the approval process instance was started and now.

### LastActorId

- **Type:** reference
- **Properties:** Group, Filter, Nillable, Sort
- **Description:** The last actor that approved, rejected, or recalled the process.

This is a relationship field.
- **Relationship name:** LastActor
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ProcessDefinitionId

- **Type:** reference
- **Properties:** Group, Filter, Sort
- **Description:** The ID of this approval process instance.

This is a relationship field.
- **Relationship name:** ProcessDefinition
- **Relationship type:** relationship
- **Refers to:** [ProcessDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-processdefinition.html)

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The status of this approval process instance.
- **Possible values:**
  - **Approved**
  - **Fault**
  - **Held**
  - **NoResponse**
  - **Pending**
  - **Reassigned**
  - **Rejected**
  - **Removed**
  - **Started**

### SubmittedById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user who submitted the approval process.

This is a relationship field.
- **Relationship name:** SubmittedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### TargetObjectId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the object affected by this approval process instance.

This is a polymorphic relationship field.
- **Relationship name:** TargetObject
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), Accreditation, ActivationTarget, [Address](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-address.html), [AlternativePaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-alternativepaymentmethod.html), AssessmentIndicatorDefinition, AssessmentTask, AssessmentTaskContentDocument, AssessmentTaskDefinition, AssessmentTaskIndDefinition, AssessmentTaskOrder, [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html), [AssetRelationship](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetrelationship.html), [AssignedResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assignedresource.html), [AuthorizationForm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authorizationform.html), [AuthorizationFormConsent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authorizationformconsent.html), [AuthorizationFormDataUse](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authorizationformdatause.html), [AuthorizationFormText](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authorizationformtext.html), Award, BoardCertification, BusinessLicense, BusinessMilestone, BusinessProfile, [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), CareBarrier, CareBarrierDeterminant, CareBarrierType, CareDeterminant, CareDeterminantType, CareDiagnosis, CareInterventionType, CareMetricTarget, CareObservation, CareObservationComponent, CarePgmProvHealthcareProvider, CarePreauth, CarePreauthItem, CareProgram, CareProgramCampaign, CareProgramEligibilityRule, CareProgramEnrollee, CareProgramEnrolleeProduct, CareProgramEnrollmentCard, CareProgramGoal, CareProgramProduct, CareProgramProvider, CareProgramTeamMember, CareProviderAdverseAction, CareProviderFacilitySpecialty, CareRegisteredDevice, CareRequest, CareRequestDrug, CareRequestExtension, CareRequestItem, CareSpecialty, CareSpecialtyTaxonomy, CareTaxonomy, [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), CodeSet, CodeSetBundle, [CommSubscription](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commsubscription.html), [CommSubscriptionChannelType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commsubscriptionchanneltype.html), [CommSubscriptionConsent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commsubscriptionconsent.html), [CommSubscriptionTiming](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commsubscriptiontiming.html), ConsumptionRate, ConsumptionSchedule, [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), ContactEncounter, ContactEncounterParticipant, [ContactPointAddress](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointaddress.html), [ContactPointConsent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointconsent.html), [ContactPointEmail](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointemail.html), [ContactPointPhone](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointphone.html), [ContactPointTypeConsent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointtypeconsent.html), [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html), CoverageBenefit, CoverageBenefitItem, [CreditMemo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemo.html), [CreditMemoLine](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemoline.html), DataStream, [DataUseLegalBasis](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datauselegalbasis.html), [DataUsePurpose](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datausepurpose.html), [DelegatedAccount](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-delegatedaccount.html), [DigitalSignature](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-digitalsignature.html), [DocumentChecklistItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-documentchecklistitem.html), [DuplicateRecordItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-duplicaterecorditem.html), [DuplicateRecordSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-duplicaterecordset.html), [EmailMessage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailmessage.html), [EngagementChannelType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementchanneltype.html), EnrollmentEligibilityCriteria, [ExternalEventMapping](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externaleventmapping.html), [HealthCareDiagnosis](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-healthcarediagnosis.html), [HealthCareProcedure](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-healthcareprocedure.html), HealthcareFacility, HealthcareFacilityNetwork, HealthcarePayerNetwork, HealthcarePractitionerFacility, HealthcareProvider, HealthcareProviderNpi, HealthcareProviderSpecialty, HealthcareProviderTaxonomy, Identifier, IdentityDocument, [Image](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-image.html), IndividualApplication, [Invoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoice.html), [InvoiceLine](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoiceline.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html), [LocationTrustMeasure](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-locationtrustmeasure.html), MarketSegment, MarketSegmentActivation, MemberPlan, [MessagingEndUser](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingenduser.html), [MessagingSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingsession.html), MktCalculatedInsight, [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html), [OrgMetricScanResult](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orgmetricscanresult.html), [OrgMetricScanSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orgmetricscansummary.html), OtherComponentTask, [PartyConsent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partyconsent.html), [PaymentAuthAdjustment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentauthadjustment.html), PersonEducation, PersonLanguage, PersonLifeEvent, PersonName, PlanBenefit, PlanBenefitItem, [ProcessException](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-processexception.html), [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html), ProductFulfillmentLocation, [ProductItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productitem.html), [ProductItemTransaction](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productitemtransaction.html), [ProductRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequest.html), [ProductRequestLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequestlineitem.html), [ProductRequired](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequired.html), [ProductTransfer](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-producttransfer.html), [ProfileSkill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profileskill.html), [ProfileSkillEndorsement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profileskillendorsement.html), [ProfileSkillUser](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profileskilluser.html), [PromptAction](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promptaction.html), PurchaserPlan, PurchaserPlanAssn, [QuickTextUsage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quicktextusage.html), [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html), ReceivedDocument, [ResourceAbsence](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-resourceabsence.html), [ResourcePreference](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-resourcepreference.html), [ReturnOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorder.html), [ReturnOrderItemAdjustment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorderitemadjustment.html), [ReturnOrderItemTax](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorderitemtax.html), [ReturnOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorderlineitem.html), [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html), [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html), [ServiceResourceSkill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresourceskill.html), [ServiceTerritory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritory.html), [ServiceTerritoryMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritorymember.html), [ServiceTerritoryWorkType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritoryworktype.html), [SharingRecordCollection](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sharingrecordcollection.html), [SharingRecordCollectionItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sharingrecordcollectionitem.html), [SharingRecordCollectionMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sharingrecordcollectionmember.html), [Shift](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shift.html), [Shipment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipment.html), [ShipmentItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipmentitem.html), [SkillRequirement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skillrequirement.html), [SocialPost](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-socialpost.html), [Solution](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-solution.html), [StreamingChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-streamingchannel.html), [UnitOfMeasure](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unitofmeasure.html), [UserProvisioningRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userprovisioningrequest.html), [VideoCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocall.html), [VideoCallParticipant](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocallparticipant.html), [VideoCallRecording](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocallrecording.html), Visit, VisitedParty, Visitor, VolunteerProject, [WorkBadgeDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workbadgedefinition.html), [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html), [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html), [WorkType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktype.html), [WorkTypeGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktypegroup.html), [WorkTypeGroupMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktypegroupmember.html)

## Usage

Use this object to query or retrieve an approval process.

The following SOQL query returns details for all the ProcessInstanceStep records related to individual ProcessInstance records. The nested query references `Steps`, which is the child `relationshipName` for ProcessInstanceStep in the ProcessInstance object.

```
SELECT Id, (SELECT Id, StepStatus, Comments FROM Steps)
FROM ProcessInstance
```

The following SOQL query returns details for all the ProcessInstanceWorkItem records related to individual ProcessInstance records. The nested query references `Workitems`, which is the child `relationshipName` for ProcessInstanceWorkItem in the ProcessInstance object.

```
SELECT Id, (SELECT Id, ActorId, ProcessInstanceId FROM Workitems)
FROM ProcessInstance
```

ProcessInstanceHistory can help provide a unified read-only view of the ProcessInstanceStep and ProcessInstanceWorkItem objects.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProcessInstanceHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-processinstancehistory.md)

- [ProcessInstanceChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 58.0.

