---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88418fbc708af369dc6d200638b6f2cac38879b289fdb40463d2bfe40e2749c1
title: TopicAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-topicassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-topicassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a19e42eefd6ad82cedaa2d64b3a274ee592f8993c2b5f00d10cfcc9f7f6f9f46
products:
  - Salesforce Platform
---
# TopicAssignment

Represents the assignment of a topic to a specific feed item, record, or file.

Administrators must enable topics for objects before users can add topics to records of that object type. Topics for most objects are available in API version 30.0 and later. Topics for ContentDocument are available in API version 37.0 and later.

## Version

Introduced in API version 28.0.

## Supported Calls

`create()`, `describeSObjects()`, `delete()`, `getDeleted()`, `getUpdate()`, `query()`, `retrieve()`

## Fields

### EntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Identifier of the feed item, record, or file.

This is a polymorphic relationship field.
- **Relationship name:** Entity
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), AdvAccountForecastFact, AdvAcctForecastSetPartner, AdvAcctForecastSetUse, AiVisitRecommendRequest, AiVisitRecommendation, AiVisitTaskRcmd, AiVisitTaskRcmdRequest, [ApptBundleAggrDurDnscale](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundleaggrdurdnscale.html), [ApptBundleAggrPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundleaggrpolicy.html), [ApptBundleConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundleconfig.html), [ApptBundlePolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlepolicy.html), [ApptBundlePolicySvcTerr](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlepolicysvcterr.html), [ApptBundlePropagatePolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlepropagatepolicy.html), [ApptBundleRestrictPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlerestrictpolicy.html), [ApptBundleSortPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlesortpolicy.html), AssessmentQuestion, AssessmentQuestionResponse, AssessmentQuestionSet, [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html), AssetAccountParticipant, AssetContactParticipant, AssetMilestone, AssetTitle, AssetTitleParty, [AssetWarranty](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetwarranty.html), BundleBasedAdjustment, [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), [ChangeRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequest.html), [ChannelProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-channelprogram.html), [ChannelProgramLevel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-channelprogramlevel.html), Claim, ClaimCovPaymentAdjustment, ClaimCoverage, ClaimCoveragePaymentDetail, ClaimItem, CodeSetRelationship, [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [ContentDocument](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdocument.html), [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html), [ContractLineOutcomeData](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contractlineoutcomedata.html), CustomEntityDataTemplate, DeliveryTask, [DocumentRecipient](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-documentrecipient.html), [EnvironmentHubMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-environmenthubmember.html), [Event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.html), [Expense](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expense.html), [ExpenseReport](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expensereport.html), [ExpenseReportEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expensereportentry.html), [FeedItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-feeditem.html), Fleet, FleetAsset, FleetParticipant, [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html), InteractionSummary, [JobProfile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-jobprofile.html), [KnowledgeArticleVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledgearticleversion.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), LeadLineItem, LeadPreferredSeller, [LinkedArticle](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-linkedarticle.html), [MaintenanceAsset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-maintenanceasset.html), [MaintenancePlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-maintenanceplan.html), ManagedContentVersion, ManufacturingProgram, [MerchantAccount](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-merchantaccount.html), MfgProgramCpntFrcstFact, MfgProgramForecastFact, MfgProgramVariantFrcstFact, [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), OpportunityPreferredSeller, [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html), [PartnerFundAllocation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnerfundallocation.html), [PartnerFundClaim](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnerfundclaim.html), [PartnerFundRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnerfundrequest.html), [PartnerMarketingBudget](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnermarketingbudget.html), [PaymentIntent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentintent.html), PgmRebateTypBnftMapping, [Problem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-problem.html), ProductAvlSvcCatalogItem, [ProductConsumed](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productconsumed.html), ProductFaultCode, [ProductItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productitem.html), [ProductItemTransaction](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productitemtransaction.html), ProductLaborCode, ProductRelatedMaterial, [ProductRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequest.html), [ProductRequestLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequestlineitem.html), [ProductRequired](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequired.html), [ProductServiceCampaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productservicecampaign.html), [ProductServiceCampaignItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productservicecampaignitem.html), [ProductTransfer](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-producttransfer.html), ProgramRebateTypPayoutSrc, [ProgramRebateType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-programrebatetype.html), ProgramRebateTypeBenefit, ProgramRebateTypeFilter, ProgramRebateTypePayout, ProgramRebateTypeProduct, ProgramRebateTypeReference, RebateClaimAdjustment, RebateMemberAggregateItem, RebateMemberClaimAggregate, RebateMemberProductAggregate, RebatePartnerSpecialPrcTrm, RebatePayment, RebatePayoutAdjustment, RebateProgram, RebateProgramMember, RebateProgramMemberPayout, RebateProgramPayoutPeriod, RebatePtnrSpclPrcTrmBnft, [ResourceAbsence](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-resourceabsence.html), [ResourcePreference](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-resourcepreference.html), [ReturnOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorder.html), [ReturnOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorderlineitem.html), [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html), [ServiceCrew](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecrew.html), [ServiceCrewMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecrewmember.html), [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html), [ServiceResourceCapacity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresourcecapacity.html), [ServiceResourceSkill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresourceskill.html), [ServiceTerritory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritory.html), [ServiceTerritoryMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritorymember.html), [Shift](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shift.html), [Shipment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipment.html), [Solution](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-solution.html), [Survey](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-survey.html), [SurveyQuestion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyquestion.html), [SurveyQuestionChoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyquestionchoice.html), [SurveyQuestionResponse](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyquestionresponse.html), [Task](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-task.html), [TimeSheet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-timesheet.html), [TimeSheetEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-timesheetentry.html), [TravelMode](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-travelmode.html), UnitOfMeasureConversion, Vehicle, VehicleDefinition, VehicleUserAssignment, [WarrantyTerm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-warrantyterm.html), WarrantyTermCoverage, [WorkCapacityLimit](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workcapacitylimit.html), [WorkCapacityUsage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workcapacityusage.html), [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html), [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html), [WorkPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workplan.html), [WorkPlanSelectionRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workplanselectionrule.html), [WorkPlanTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workplantemplate.html), [WorkPlanTemplateEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workplantemplateentry.html), [WorkStep](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workstep.html), [WorkStepTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worksteptemplate.html)

### EntityKeyPrefix

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Introduced:** API version 32.0
- **Description:** The first three digits of the `EntityID` field, which identify the object type (account, opportunity, etc). This read-only field is available in API version 32.0 and later.

Interface label is “Record Key Prefix,” which appears only in reports.

### EntityType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 33.0
- **Description:** The standard name for the object type (account, opportunity, etc). This read-only field is available in API version 33.0 and later.

Interface label is “Object Type,” which appears only in reports.

  **note:** Querying topic assignments for the ManagedContentVersion entity type isn’t supported.

  **tip:** In most cases, you should use this field rather than `EntityKeyPrefix`, which exists primarily to support older reports.

### NetworkId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Identifier of the community to which the TopicAssignment belongs. This field is available only if digital experiences is enabled in your org.
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### TopicId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Identifier of the topic.

This is a relationship field.
- **Relationship name:** Topic
- **Relationship type:** relationship
- **Refers to:** [Topic](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-topic.html)

## Usage

Use this object to query the assignments of topics to feed items, records, or files. To assign or remove topics, you must have the “Assign Topics” permission.

In SOQL `SELECT` syntax, this object supports nested semi-joins, allowing queries on Knowledge articles assigned to specific topics. For example:

```
SELECT parentId FROM KnowledgeArticleViewStat
    WHERE parentId in (SELECT KnowledgeArticleId FROM KnowledgeArticleVersion
    WHERE publishStatus = 'Online' AND language = 'en_US'
    AND  Id in (select EntityId from TopicAssignment where TopicId ='0T0xx0000000xxx'))
```

There is no SOQL limit if the logged-in user has the “View All Data” permission. If they do have that permission, do one of the following:

- Specify a LIMIT clause of 1,100 records or fewer.
- Filter on `Id` or `Entity` when using a `WHERE` clause with "=".

**important:** Deleting this object's records removes all its data. This action is irreversible.

**note:** When you create a report type on the TopicAssignment object, all queries are generated in SQL, which does not enforce the 1,100 record limit clause.

