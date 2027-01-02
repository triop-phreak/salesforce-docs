---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3976edc4d2649983a6274b032fc545a0492fc18d761cf2c1f03d3b3c9c06d33
title: StandardObjectNameShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/virtual-calls/api/objects/sforce-api-associated-objects-share.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-associated-objects-share.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 697badf9a9eb901d86d1abfa4e00d4eb2e61b77c89d7711ed9aa1a714e7837e9
products:
  - Industry Solutions
---

# StandardObjectNameShare

*StandardObjectName*Share is the model for all share objects associated with standard objects. These objects represent a sharing entry on the standard object.

The object name is variable and uses *StandardObjectName*Share syntax. For example, AccountBrandShare is a sharing entry on an account brand. We list the available associated share objects at the end of this topic. For specific version information, see the standard object documentation.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for AccountBrandShare, see the special access rules for AccountBrand.

## Fields

### AccessLevel

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The level of access allowed. Values are:

  - `All` (owner)
  - `Edit` (read/write)
  - `Read` (read only)

### ParentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the parent record.

### RowCause

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Reason that the sharing entry exists.

### UserOrGroupId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the user or group that has been given access to the object.

## Objects That Follow This Model

These objects follow the standard pattern for associated feed objects.

- [AISentimentResult](https://developer.salesforce.com/docs/sentiment-insights/sforce-api-objects-aisentimentresult.md)
- [ActionableListDtastClmnUsr](https://developer.salesforce.com/docs/actionable-segmentation/sforce-api-objects-actionablelistdtastclmnusr.md)
- [ActionableListMember](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_actionablelistmember.htm)
- ActionPlanShare
- ActionPlanTemplateShare
- [AirTravelEmssnFctr](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_airtravelemssnfctr.htm)
- [AirTravelEnrgyUse](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_airtravelenrgyuse.htm)
- [Assessment](https://developer.salesforce.com/docs/discovery-framework/sforce-api-objects-assessment.md)
- [ApplicationReview](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_applicationreview.htm)
- [AssessmentIndicatorDefinition](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_assessmentindicatordefinition.htm)
- [AssessmentQuestion](https://developer.salesforce.com/docs/discovery-framework/sforce-api-objects-assessmentquestion.md)
- [AssessmentQuestionAssignment](https://developer.salesforce.com/docs/discovery-framework/sforce-api-objects-assessmentquestionassignment.md)
- [AssessmentQuestionResponse](https://developer.salesforce.com/docs/discovery-framework/sforce-api-objects-assessmentquestionresponse.md)
- [AssessmentQuestionSet](https://developer.salesforce.com/docs/discovery-framework/sforce-api-objects-assessmentquestionset.md)
- [AssetAccountParticipant](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_assetaccountparticipant.htm)
- [AssetContactParticipant](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_assetcontactparticipant.htm)
- [AssetMilestone](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_assetmilestone.htm)
- [BenefitType](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_benefittype.htm)
- [BldgEnrgyIntensity](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_bldgenrgyintensity.htm)
- [BldgEnrgyIntensityCnfg](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/tooling_api_objects_vehassetenrgyusecnfg.htm)
- [BldgEnrgyIntensityVal](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_bldgenrgyintensityval.htm)
- [BldgSizeCategory](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_bldgsizecategory.htm)
- [Budget](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_budget.htm)
- [CompliancePolicyVersion](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-compliancepolicyversion.md)
- [ComplianceTest](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-compliancetest.md)
- [Regulation](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-regulationclause.md)
- [CrbnEmssnScopeAlloc](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_crbnemssnscopealloc.htm)
- [CrbnEmssnScopeAllocVal](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_crbnemssnscopeallocval.htm)
- [DocumentDecisionRequirement](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_documentdecisionrequirement.htm)
- [ElectricityEmssnFctrSet](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_electricityemssnfctrset.htm)
- [ExpressionSetVersion](https://developer.salesforce.com/docs/business-rules-engine/expression-set/sforce-api-objects-expressionsetversion.md)
- [FrgtHaulingEmssnFctr](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_frgthaulingemssnfctr.htm)
- [FrgtHaulingEnrgyUse](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_frgthaulingenrgyuse.htm)
- [FundingAward](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_fundingaward.htm)
- [FundingOpportunity](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_fundingopportunity.htm)
- [GameDefinition](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_gamedefinition.htm)
- [GameParticipant](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_gameparticipant.htm)
- [GameParticipantReward](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_gameparticipantreward.htm)
- [GeneratedWaste](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_generatedwaste.htm)
- [GroundTravelEmssnFctr](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_groundtravelemssnfctr.htm)
- [GroundTravelEnrgyUse](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_groundtravelenrgyuse.htm)
- [HotelStayEmssnFctr](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_hotelstayemssnfctr.htm)
- [HotelStayEnrgyUse](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_hotelstayenrgyuse.htm)
- [GenericVisitTask](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_genericvisittask.htm)
- [GenericVisitTaskContext](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_genericvisittaskcontext.htm)
- [GnrcVstKeyPerformanceInd](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_gnrcvstkeyperformanceind.htm)
- [GnrcVstTaskContextRelation](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_gnrcvsttaskcontextrelation.htm)
- [IndividualApplication](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_individualapplication.htm)
- [InflationRate](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_inflationrate.htm)
- [JournalType](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_journaltype.htm)
- [LeadLineItem](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_leadlineitem.htm)
- [LeadPreferredSeller](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_leadpreferredseller.htm)
- [LoyaltyLedgerTraceability](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltyledgertraceability.htm)
- [LoyaltyProgram](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltyprogram.htm)
- [LoyaltyProgramMember](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltyprogrammember.htm)
- [LoyaltyProgramMemberCase](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltyprogrammembercase.htm)
- [LoyaltyProgramMemberMerge](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/lty/loyalty/sforce_api_objects_loyaltyprogrammembermerge.html)
- [LoyaltyProgramPartner](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltyprogrampartner.htm)
- [LoyaltyProgramProcess](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltyprogramprocess.htm)
- [LoyaltyProgramWidget](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltyprogramwidget.htm)
- [OmniProcessAsmtQuestionVer](https://developer.salesforce.com/docs/discovery-framework/sforce-api-objects-omniprocessasmtquestionver.md)
- [OpportunityPreferredSeller](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_opportunitypreferredseller.htm)
- [OtherEmssnFctrSet](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_otheremssnfctrset.htm)
- [OtherEmssnFctrSetItem](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_otheremssnfctrsetitem.htm)
- [OutboundEngmtContentRsrc](https://developer.salesforce.com/docs/atlas.en-us.referral_marketing.meta/referral_marketing/referral_api_objects_outboundengmtcontentrsrc.htm)
- [PartyRelationshipGroup](https://developer.salesforce.com/docs/group-membership-households/standard-objects/sforce-api-objects-partyrelationshipgroup.md)
- [PcmtEmssnFctrSet](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_pcmtemssnfctrset.htm)
- [PcmtEmssnFctrSetItem](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_pcmtemssnfctrsetitem.htm)
- [PreliminaryApplicationRef](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_preliminaryapplicationref.htm)
- [ProgramEnrollment](https://developer.salesforce.com/docs/atlas.en-us.244.0.nonprofit_cloud.meta/nonprofit_cloud/sforce_api_objects_programenrollment.htm)
- [Promotion](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_promotion.htm)
- [PromotionExecutionEvalGrp](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_promotionexecutionevalgrp.htm)
- [PromotionExecEvalGrpItem](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_promotionexecevalgrpitem.htm)
- [RebateClaim](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_rebateclaim.htm)
- [RecordAlert](https://developer.salesforce.com/docs/atlas.en-us.254.0.industries_reference.meta/industries_reference/sforce_api_objects_recordalert.htm)
- [RefrigerantEmssnFctr](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_refrigerantemssnfctr.htm)
- [RegulationVersion](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-regulationversion.md)
- [RentalCarEmssnFctr](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_rentalcaremssnfctr.htm)
- [RentalCarEnrgyUse](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_rentalcarenrgyuse.htm)
- [Scope3CrbnFtprnt](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_scope3crbnftprnt.htm)
- [Scope3EmssnSrc](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_scope3emssnsrc.htm)
- [Scope3PcmtItem](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_scope3pcmtitem.htm)
- [Scope3PcmtSummary](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_scope3pcmtsummary.htm)
- [StnryAssetCrbnFtprnt](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_stnryassetcrbnftprnt.htm)
- [StnryAssetCrbnFtprntItm](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_stnryassetcrbnftprntitm.htm)
- [StnryAssetEnrgyUse](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_stnryassetenrgyuse.htm)
- [StnryAssetEnvrSrc](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_stnryassetenvrsrc.htm)
- [VehicleAssetCrbnFtprnt](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_vehicleassetcrbnftprnt.htm)
- [VehicleAssetEmssnSrc](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_vehicleassetemssnsrc.htm)
- [VehicleAssetEnrgyUse](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_vehicleassetenrgyuse.htm)
- [VehAssetEnrgyUseCnfg](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/tooling_api_objects_stnryassetenrgyusecnfg.htm)
- [Voucher](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_voucher.htm)
- [VoucherDefinition](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_voucherdefinition.htm)
- [WasteFootprint](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_wastefootprint.htm)
- [WasteFootprintItem](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_wastefootprintitem.htm)
- [WstDispoEmssnFctrSet](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_wstdispoemssnfctrset.htm)
- [WstDispoEmssnFctrSetItm](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_wstdispoemssnfctrsetitm.htm)
- [StnryAssetEnrgyUseCnfg](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/tooling_api_objects_bldgenrgyintensitycnfg.htm)
- [Vehicle](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_vehicle.htm)
- [Visit](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_visit.htm)
