---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c5266b94dae479ff60d328b89c4b330d4d9a67ef5917d04347ecfe24f43cba7
title: StandardObjectNameHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/virtual-calls/api/objects/sforce-api-associated-objects-history.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-associated-objects-history.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42448319a924b9da1391201e740833ad1dd40d63147a704d822fe3fc5a38782f
products:
  - Industry Solutions
---

# StandardObjectNameHistory

*StandardObjectName*History is the model for all history objects associated with standard objects. These objects represent the history of changes to the values in the fields of a standard object.

The object name is variable and uses *StandardObjectName*History syntax. For example, AccountHistory represents the history of changes to the values of an account record’s fields. We list the available associated history objects at the end of this topic. For specific version information, see the documentation for the standard object.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for AccountHistory, see the special access rules for Account.

## Fields

### StandardObjectNameId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: ID of the standard object.

### Field

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: Name of the field that was changed.

### NewValue

- **Type**: anyType
- **Properties**: Nillable, Sort
- **Description**: New value of the field that was changed.

### OldValue

- **Type**: anyType
- **Properties**: Nillable, Sort
- **Description**: Old value of the field that was changed.

## Objects That Follow This Model

These objects follow the standard pattern for associated feed objects.

- [ActionableListMember](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_actionablelistmember.htm)
- [AirTravelEmssnFctr](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_airtravelemssnfctr.htm)
- [AirTravelEnrgyUse](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_airtravelenrgyuse.htm)
- [Assessment](https://developer.salesforce.com/docs/discovery-framework/sforce-api-objects-assessment.md)
- [ApplicationReview](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_applicationreview.htm)
- [AssessmentIndicatorDefinition](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_assessmentindicatordefinition.htm)
- [AssessmentQuestion](https://developer.salesforce.com/docs/discovery-framework/sforce-api-objects-assessmentquestion.md)
- [AssessmentQuestionAssignment](https://developer.salesforce.com/docs/discovery-framework/sforce-api-objects-assessmentquestionassignment.md)
- [AssessmentQuestionResponse](https://developer.salesforce.com/docs/discovery-framework/sforce-api-objects-assessmentquestionresponse.md)
- [AssessmentQuestionSet](https://developer.salesforce.com/docs/discovery-framework/sforce-api-objects-assessmentquestionset.md)
- [AssessmentQuestionVersion](https://developer.salesforce.com/docs/discovery-framework/sforce-api-objects-assessmentquestionversion.md)
- [AssessmentSignature](https://developer.salesforce.com/docs/discovery-framework/sforce-api-objects-assessmentsignature.md)
- [AssetAccountParticipant](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_assetaccountparticipant.htm)
- [AssetContactParticipant](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_assetcontactparticipant.htm)
- [AssetMilestone](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_assetmilestone.htm)
- [BatchJob](https://developer.salesforce.com/docs/batch/sforce-api-objects-batchjob.md)
- [BatchJobPartFailedRecord](https://developer.salesforce.com/docs/batch/sforce-api-objects-batchjobpartfailedrecord.md)
- [BatchJobPart](https://developer.salesforce.com/docs/batch/sforce-api-objects-batchjobpart.md)
- [BenefitSchedule](https://developer.salesforce.com/docs/atlas.en-us.244.0.nonprofit_cloud.meta/nonprofit_cloud/sforce_api_objects_benefitschedule.htm)
- [BenefitSession](https://developer.salesforce.com/docs/atlas.en-us.244.0.nonprofit_cloud.meta/nonprofit_cloud/sforce_api_objects_benefitsession.htm)
- [BldgEnrgyIntensity](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_bldgenrgyintensity.htm)
- [BldgEnrgyIntensityCnfg](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/tooling_api_objects_vehassetenrgyusecnfg.htm)
- [BldgEnrgyIntensityVal](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_bldgenrgyintensityval.htm)
- [BldgSizeCategory](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_bldgsizecategory.htm)
- [Budget](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_budget.htm)
- [BudgetAllocation](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_budgetallocation.htm)
- [BusOperProcParticipant](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-busoperprocparticipant.md)
- [CmplControlParticipant](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-cmplcontrolparticipant.md)
- [CmplControlVersionTest](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-cmplcontrolversiontest.md)
- [CmplCtrlVerTestExecution](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-cmplctrlvertestexecution.md)
- [CmplPolicyParticipant](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-cmplpolicyparticipant.md)
- [CmplVldProcdParticipant](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-cmplvldprocdparticipant.md)
- [ComplianceTest](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-compliancetest.md)
- [CrbnEmssnScopeAlloc](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_crbnemssnscopealloc.htm)
- [CrbnEmssnScopeAllocVal](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_crbnemssnscopeallocval.htm)
- [DocumentDecisionRequirement](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_documentdecisionrequirement.htm)
- [ElectricityEmssnFctrSet](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_electricityemssnfctrset.htm)
- [ExpressionSet](https://developer.salesforce.com/docs/business-rules-engine/expression-set/sforce-api-objects-expressionset.md)
- [ExpressionSetVersion](https://developer.salesforce.com/docs/business-rules-engine/expression-set/sforce-api-objects-expressionsetversion.md)
- [FrgtHaulingEmssnFctr](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_frgthaulingemssnfctr.htm)
- [FrgtHaulingEnrgyUse](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_frgthaulingenrgyuse.htm)
- [FundingAward](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_fundingaward.htm)
- [FundingAwardAmendment](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_fundingawardamendment.htm)
- [FundingAwardRequirement](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_fundingawardrequirement.htm)
- [FundingDisbursement](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_fundingdisbursement.htm)
- [FundingOpportunity](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_fundingopportunity.htm)
- [GameDefinition](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_gamedefinition.htm)
- [GameParticipant](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_gameparticipant.htm)
- [GameParticipantReward](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_gameparticipantreward.htm)
- [GameReward](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_gamereward.htm)
- [GeneratedWaste](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_generatedwaste.htm)
- [GenericVisitTask](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_genericvisittask.htm)
- [GenericVisitTaskContext](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_genericvisittaskcontext.htm)
- [GnrcVstKeyPerformanceInd](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_gnrcvstkeyperformanceind.htm)
- [GnrcVstTaskContextRelation](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_gnrcvsttaskcontextrelation.htm)
- [GroundTravelEmssnFctr](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_groundtravelemssnfctr.htm)
- [GroundTravelEnrgyUse](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_groundtravelenrgyuse.htm)
- [HotelStayEmssnFctr](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_hotelstayemssnfctr.htm)
- [HotelStayEnrgyUse](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_hotelstayenrgyuse.htm)
- [IndividualApplication](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_individualapplication.htm)
- [InflationRate](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_inflationrate.htm)
- [JournalSubType](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_journalsubtype.htm)
- [JournalType](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_journaltype.htm)
- [LeadLineItem](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_leadlineitem.htm)
- [LeadPreferredSeller](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_leadpreferredseller.htm)
- [LoyaltyMemberCurrency](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltymembercurrency.htm)
- [LoyaltyMembershipLifecycle](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltymembershiplifecycle.htm)
- [LoyaltyMemberTier](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltymembertier.htm)
- [LoyaltyPartnerProduct](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltypartnerproduct.htm)
- [LoyaltyPgmEngmtAttribute](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltypgmengmtattribute.htm)
- [LoyaltyPgmEngmtAttrProm](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltypgmengmtattrprom.htm)
- [LoyaltyPgmGroupMbrRlnspHistory](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltypgmgroupmbrrlnsp.htm)
- [LoyaltyPgmMbrAttributeVal](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltypgmmbrattributeval.htm)
- [LoyaltyPgmPartnerCurrency](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/lty/sforce_api_objects_loyaltypgmpartnercurrency.html)
- [LoyaltyPgmPartnerPromotion](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/lty/loyalty/sforce_api_objects_loyaltypgmpartnerpromotion.html)
- [LoyaltyPgmPtnrPrepaidPack](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/lty/sforce_api_objects_loyaltypgmptnrprepaidpack.html)
- [LoyaltyProgram](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltyprogram.htm)
- [LoyaltyProgramBadge](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/lty/loyalty/sforce_api_objects_loyaltyprogrambadge.html)
- [LoyaltyProgramMbrPromotion](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltyprogrammbrpromotion.htm)
- [LoyaltyProgramMember](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltyprogrammember.htm)
- [LoyaltyProgramMemberBadge](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/lty/loyalty/sforce_api_objects_loyaltyprogrammemberbadge.html)
- [LoyaltyProgramMemberCase](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)
- [LoyaltyProgramPartner](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltyprogrampartner.htm)
- [LoyaltyProgramProcess](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltyprogramprocess.htm)
- [LoyaltyTier](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltytier.htm)
- [MemberBenefit](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_memberbenefit.htm)
- [OcrDocumentScanResult](https://developer.salesforce.com/docs/intelligent-document-reader/standard-objects/intelligent-document-reader-ocrdocumentscanresult.md) (Intelligent Document Reader)
- [OcrDocumentScanResult](https://developer.salesforce.com/docs/intelligent-form-reader/industries-einstein-api/industries-einstein-objects-ocrdocumentscanresult.md) (Intelligent Form Reader)
- [OmniProcessAsmtQuestionVer](https://developer.salesforce.com/docs/discovery-framework/sforce-api-objects-omniprocessasmtquestionver.md)
- [OpportunityPreferredSeller](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_opportunitypreferredseller.htm)
- [OtherEmssnFctrSet](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_otheremssnfctrset.htm)
- [OtherEmssnFctrSetItem](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_otheremssnfctrsetitem.htm)
- [PartyRelationshipGroup](https://developer.salesforce.com/docs/group-membership-households/standard-objects/sforce-api-objects-partyrelationshipgroup.md)
- [PcmtEmssnFctrSet](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_pcmtemssnfctrset.htm)
- [PcmtEmssnFctrSetItem](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_pcmtemssnfctrsetitem.htm)
- [PreliminaryApplicationRef](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_preliminaryapplicationref.htm)
- [Program](https://developer.salesforce.com/docs/atlas.en-us.244.0.nonprofit_cloud.meta/nonprofit_cloud/sforce_api_objects_program.htm)
- [ProgramEnrollment](https://developer.salesforce.com/docs/atlas.en-us.244.0.nonprofit_cloud.meta/nonprofit_cloud/sforce_api_objects_programenrollment.htm)
- [Promotion](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_promotion.htm)
- [PromotionChannel](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_promotionchannel.htm)
- [PromotionLimit](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_promotionlimit.htm)
- [PromotionLimitUsage](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_promotionlimitusage.htm)
- [PromotionLoyaltyPtnrProdt](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_promotionloyaltyptnrprod.htm)
- [PromotionMarketSegment](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_promotionmarketsegment.htm)
- [PromotionPartyUsage](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_promotionpartyusage.htm)
- [PromotionPartyUsageDetail](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_promotionpartyusagedetail.htm)
- [PromotionProduct](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_promotionproduct.htm)
- [PromotionProductCategory](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_promotionproductcategory.htm)
- [PromTmplExtdRewardDef](https://developer.salesforce.com/docs/atlas.en-us.referral_marketing.meta/referral_marketing/sforce_api_objects_promtmplextdrewarddef.htm)
- [RebateClaim](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_rebateclaim.htm)
- [RecordAlert](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_recordalert.htm)
- [RegulationParticipant](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-regulationparticipant.md)
- [RefrigerantEmssnFctr](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_refrigerantemssnfctr.htm)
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
- [VehicleDefinition](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_vehicledefinition.htm)
- [Visit](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_visit.htm)
