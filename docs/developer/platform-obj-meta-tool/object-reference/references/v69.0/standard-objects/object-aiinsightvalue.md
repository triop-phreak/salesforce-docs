---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12e986da2e37d5713510e83c245d512f34d53175592d2acd9bae96cc0231f48a
title: AIInsightValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-aiinsightvalue.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiinsightvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db28f875c1dd75f1147c68f55b8928ec10beccf016d825489ea8f494f6b6aeab
products:
  - Salesforce Platform
---

# AIInsightValue

Represents an Einstein prediction insight value. 

An Einstein insight is created every time an Einstein feature, such as Prediction Builder, makes a prediction. An insight is represented by a root AIRecordInsight and the following child objects: AIInsightAction, AIInsightFeedback, AIInsightReason, and AIInsightValue.

AIInsightValue is a one-to-many child of AIRecordInsight. AIInsightValue represents a predicted value of a predicted insight.

## Version

Introduced in API version 47.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Available when Einstein features such as Prediction Builder or Case Classification are enabled. To access an AIInsightValue record, you must have access to the related AIRecordInsight record. To grant a user the right to create an AIInsightValue record, you can use the AICreateInsightObjects or the CreateAIInsights permission.

## Fields

### AiInsightActionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of the associated AIInsightAction.

This is a relationship field.
- **Relationship name:** AiInsightAction
- **Relationship type:** relationship
- **Refers to:** [AIInsightAction](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiinsightaction.html)

### AiRecordInsightId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The unique ID of the associated AIRecordInsight.

This is a relationship field.
- **Relationship name:** AiRecordInsight
- **Relationship type:** relationship
- **Refers to:** [AIRecordInsight](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-airecordinsight.html)

### Confidence

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Relative confidence strength of the generated prediction insight. Higher values (near 1.0) indicate stronger confidence.

### Field

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The name of the target field Einstein is making predictions for, such as “AnnualRevenue”.

### FieldValueLowerBound

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The lower bound value.

### FieldValueUpperBound

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The upper bound value.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the AIInsightValue.

### SobjectLookupValueId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of the value object, if this insight value references an object.

This is a relationship field.
- **Relationship name:** SobjectLookupValue
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), Accreditation, ActivationTarget, [Address](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-address.html), [AlternativePaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-alternativepaymentmethod.html), ApiAnomalyEventStore, AssessmentIndicatorDefinition, AssessmentTask, AssessmentTaskContentDocument, AssessmentTaskDefinition, AssessmentTaskIndDefinition, AssessmentTaskOrder, [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html), [AssetRelationship](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetrelationship.html), [AssignedResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assignedresource.html), [AssociatedLocation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-associatedlocation.html), [AuthorizationForm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authorizationform.html), [AuthorizationFormConsent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authorizationformconsent.html), [AuthorizationFormDataUse](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authorizationformdatause.html), [AuthorizationFormText](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authorizationformtext.html), Award, BoardCertification, BusinessLicense, BusinessMilestone, BusinessProfile, [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), [CampaignMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaignmember.html), [CardPaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cardpaymentmethod.html), CareBarrier, CareBarrierDeterminant, CareBarrierType, CareDeterminant, CareDeterminantType, CareDiagnosis, CareInterventionType, CareMetricTarget, CareObservation, CareObservationComponent, CarePgmProvHealthcareProvider, CarePreauth, CarePreauthItem, CareProgram, CareProgramCampaign, CareProgramEligibilityRule, CareProgramEnrollee, CareProgramEnrolleeProduct, CareProgramEnrollmentCard, CareProgramGoal, CareProgramProduct, CareProgramProvider, CareProgramTeamMember, CareProviderAdverseAction, CareProviderFacilitySpecialty, CareProviderSearchableField, CareRegisteredDevice, CareRequest, CareRequestDrug, CareRequestExtension, CareRequestItem, CareSpecialty, CareSpecialtyTaxonomy, CareTaxonomy, [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), CodeSet, CodeSetBundle, [CommSubscription](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commsubscription.html), [CommSubscriptionChannelType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commsubscriptionchanneltype.html), [CommSubscriptionConsent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commsubscriptionconsent.html), [CommSubscriptionTiming](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commsubscriptiontiming.html), ConsumptionRate, ConsumptionSchedule, [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), ContactEncounter, ContactEncounterParticipant, [ContactPointAddress](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointaddress.html), [ContactPointConsent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointconsent.html), [ContactPointEmail](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointemail.html), [ContactPointPhone](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointphone.html), [ContactPointTypeConsent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointtypeconsent.html), [ContactRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactrequest.html), [ContentVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentversion.html), [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html), CoverageBenefit, CoverageBenefitItem, CredentialStuffingEventStore, [CreditMemo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemo.html), [CreditMemoLine](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemoline.html), [DataUseLegalBasis](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datauselegalbasis.html), [DataUsePurpose](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datausepurpose.html), [DelegatedAccount](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-delegatedaccount.html), [DigitalWallet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-digitalwallet.html), [DocumentChecklistItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-documentchecklistitem.html), [DuplicateRecordItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-duplicaterecorditem.html), [DuplicateRecordSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-duplicaterecordset.html), [EmailMessage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailmessage.html), [EngagementChannelType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementchanneltype.html), EnrollmentEligibilityCriteria, [Event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.html), [HealthCareDiagnosis](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-healthcarediagnosis.html), [HealthCareProcedure](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-healthcareprocedure.html), HealthcareFacility, HealthcareFacilityNetwork, HealthcarePayerNetwork, HealthcarePractitionerFacility, HealthcareProvider, HealthcareProviderNpi, HealthcareProviderSpecialty, HealthcareProviderTaxonomy, [Idea](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-idea.html), Identifier, IdentityDocument, [Image](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-image.html), [Individual](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individual.html), IndividualApplication, [Invoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoice.html), [InvoiceLine](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoiceline.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html), [LocationTrustMeasure](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-locationtrustmeasure.html), MemberPlan, [MessagingEndUser](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingenduser.html), [OperatingHours](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-operatinghours.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [OpportunityContactRole](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitycontactrole.html), [OpportunityLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitylineitem.html), [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html), [OrderItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitem.html), OtherComponentTask, [PartyConsent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partyconsent.html), [Payment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-payment.html), [PaymentAuthAdjustment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentauthadjustment.html), [PaymentAuthorization](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentauthorization.html), [PaymentGateway](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentgateway.html), [PaymentGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentgroup.html), [PaymentLineInvoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentlineinvoice.html), PersonEducation, PersonLanguage, PersonLifeEvent, PersonName, PlanBenefit, PlanBenefitItem, [Pricebook2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebook2.html), [PricebookEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebookentry.html), [ProcessException](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-processexception.html), [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html), ProductConsumptionSchedule, ProductFulfillmentLocation, [ProductItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productitem.html), [ProductItemTransaction](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productitemtransaction.html), [ProductRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequest.html), [ProductRequestLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequestlineitem.html), [ProductRequired](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequired.html), [ProductTransfer](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-producttransfer.html), [ProfileSkill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profileskill.html), [ProfileSkillEndorsement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profileskillendorsement.html), [ProfileSkillUser](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profileskilluser.html), PurchaserPlan, PurchaserPlanAssn, [QuickText](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quicktext.html), ReceivedDocument, [Recommendation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recommendation.html), [Refund](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-refund.html), [RefundLinePayment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-refundlinepayment.html), ReportAnomalyEventStore, [ResourceAbsence](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-resourceabsence.html), [ResourcePreference](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-resourcepreference.html), [ReturnOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorder.html), [ReturnOrderItemAdjustment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorderitemadjustment.html), [ReturnOrderItemTax](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorderitemtax.html), [ReturnOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorderlineitem.html), [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html), [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html), [ServiceResourceSkill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresourceskill.html), [ServiceTerritory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritory.html), [ServiceTerritoryMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritorymember.html), [ServiceTerritoryWorkType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritoryworktype.html), SessionHijackingEventStore, [SharingRecordCollection](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sharingrecordcollection.html), [Shift](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shift.html), [Shipment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipment.html), [ShipmentItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipmentitem.html), [SkillRequirement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skillrequirement.html), [SocialPersona](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-socialpersona.html), [SocialPost](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-socialpost.html), [Solution](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-solution.html), [Task](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-task.html), [TimeSlot](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-timeslot.html), [UnitOfMeasure](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unitofmeasure.html), [UserProvisioningRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userprovisioningrequest.html), [VideoCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocall.html), Visit, VisitedParty, Visitor, [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html), VolunteerProject, [WorkBadge](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workbadge.html), [WorkBadgeDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workbadgedefinition.html), [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html), [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html), WorkThanks, [WorkType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktype.html), [WorkTypeGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktypegroup.html), [WorkTypeGroupMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktypegroupmember.html)

### SobjectType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of the value object, such as Account or Case, if this insight value references an object.

### Value

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The prediction result insight value.

### ValueType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** The data type of the prediction result insight value.
- **Possible values:**
  - **Boolean** — Boolean
  - **Currency** — Currency
  - **DateTime** — DateTime
  - **Enum** — Enum
  - **Lookup** — Lookup
  - **Number** — Number
  - **String** — String

## Usage

When an Einstein feature makes a prediction and saves the results, the following events happen in a single atomic operation:

- An AIRecordInsight record is created and populated with information about the prediction insight. AIInsightAction, AIInsightReason, and AIInsightValue records are also created and made children of the AIRecordInsight record.
- If the Einstein feature uses AI prediction fields, prediction result values are written to the target AI prediction field.
- An AIPredictionEvent platform event is created, and any subscriber to AIPredictionEvent is notified.

When Einstein writes prediction results back to AI prediction fields, record save custom logic, such as Apex triggers, workflow rules, and assignment rules, aren’t run. To add custom logic based on Einstein prediction results, use a platform event subscriber, such as Process Builder, to get notifications for AIPredictionEvents that contain references to Einstein insight objects.

Custom fields can’t be added to Einstein insight objects.

Einstein insights contain information about target fields and predicted value. Your org may have created Einstein predictions that are associated with target fields with field-level security restrictions. To control how users access Einstein insights records, use Salesforce data access features such as user profiles and permission sets.

