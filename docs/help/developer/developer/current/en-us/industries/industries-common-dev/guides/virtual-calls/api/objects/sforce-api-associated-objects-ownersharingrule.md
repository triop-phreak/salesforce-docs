---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7481e5b420e1f93148c22dd4d68ceb94d43d33b656150c1f441edb9e87668abd
title: StandardObjectNameOwnerSharingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/virtual-calls/api/objects/sforce-api-associated-objects-ownersharingrule.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-associated-objects-ownersharingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f4dbfab79bc8204555daa6ac986bd8aa5eef6192914e854c77c4ac3b49d2a4f
products:
  - Industry Solutions
---



# StandardObjectNameOwnerSharingRule

*StandardObjectName*OwnerSharingRule is the model for all owner sharing rule objects associated with standard objects. These objects represent a rule for sharing a standard object with users other than the owner.

The object name is variable and uses *StandardObjectName*OwnerSharingRule syntax. For example, ChannelProgramOwnerSharingRule is a rule for sharing a channel program with users other than the channel program owner. We list the available associated owner sharing rule objects at the end of this topic. For specific version information, see the standard object documentation.



**note:** To enable access to this object for your org, contact Salesforce customer support. However, we recommend that you instead use Metadata API to programmatically update owner sharing rules because it triggers automatic sharing rule recalculation. The [SharingRules](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharingrules.htm) Metadata API type is enabled for all orgs.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for ChannelProgramOwnerSharingRule, see the special access rules for ChannelProgram.

## Fields

### AccessLevel

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Determines the level of access users have to records. Values are:

  - `Read` (read only)
  - `Edit` (read/write)

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Description of the sharing rule. Maximum length is 1000 characters.

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

  When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

### GroupId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the source group. Records that are owned by users in the source group trigger the rule to give access.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Label of the sharing rule as it appears in the UI. Maximum length is 80 characters.

### UserOrGroupId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the user or group that you are granting access to.

## Objects That Follow This Model

These objects follow the standard pattern for associated feed objects.

- [ActionableListDtastClmnUsr](https://developer.salesforce.com/docs/actionable-segmentation/sforce-api-objects-actionablelistdtastclmnusr.md)
- [ActionableListMember](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_actionablelistmember.htm)
- ActionPlanOwnerSharingRule
- ActionPlanTemplateOwnerSharingRule
- [AirTravelEmssnFctr](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_airtravelemssnfctr.htm)
- [AirTravelEnrgyUse](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_airtravelenrgyuse.htm)
- [ApplicationReview](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_applicationreview.htm)
- [AssessmentIndicatorDefinition](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_assessmentindicatordefinition.htm)
- [AssetAccountParticipant](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_assetaccountparticipant.htm)
- [AssetContactParticipant](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_assetcontactparticipant.htm)
- [AssetMilestone](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_assetmilestone.htm)
- [BenefitSchedule](https://developer.salesforce.com/docs/atlas.en-us.244.0.nonprofit_cloud.meta/nonprofit_cloud/sforce_api_objects_benefitschedule.htm)
- [BenefitSession](https://developer.salesforce.com/docs/atlas.en-us.244.0.nonprofit_cloud.meta/nonprofit_cloud/sforce_api_objects_benefitsession.htm)
- [BenefitType](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_benefittype.htm)
- [BldgEnrgyIntensity](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_bldgenrgyintensity.htm)
- [BldgEnrgyIntensityCnfg](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/tooling_api_objects_vehassetenrgyusecnfg.htm)
- [BldgEnrgyIntensityVal](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_bldgenrgyintensityval.htm)
- [BldgSizeCategory](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_bldgsizecategory.htm)
- [Budget](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_budget.htm)
- [ComplianceTest](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-compliancetest.md)
- [CrbnEmssnScopeAlloc](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_crbnemssnscopealloc.htm)
- [CrbnEmssnScopeAllocVal](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_crbnemssnscopeallocval.htm)
- [DocumentDecisionRequirement](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_documentdecisionrequirement.htm)
- [ElectricityEmssnFctrSet](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_electricityemssnfctrset.htm)
- [ExpressionSetVersion](https://developer.salesforce.com/docs/business-rules-engine/expression-set/sforce-api-objects-expressionsetversion.md)
- [FrgtHaulingEmssnFctr](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_frgthaulingemssnfctr.htm)
- [FrgtHaulingEnrgyUse](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_frgthaulingenrgyuse.htm)
- [FundingAward](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_fundingaward.htm)
- [FundingOpportunity](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_fundingopportunity.htm)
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
- [JournalType](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_journaltype.htm)
- [LeadLineItem](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_leadlineitem.htm)
- [LeadPreferredSeller](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_leadpreferredseller.htm)
- [LoyaltyProgram](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltyprogram.htm)
- [LoyaltyProgramMember](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltyprogrammember.htm)
- [LoyaltyProgramMemberCase](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltyprogrammembercase.htm)
- [LoyaltyProgramPartner](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltyprogrampartner.htm)
- [LoyaltyProgramProcess](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltyprogramprocess.htm)
- [OpportunityPreferredSeller](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_opportunitypreferredseller.htm)
- [OtherEmssnFctrSet](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_otheremssnfctrset.htm)
- [OtherEmssnFctrSetItem](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_otheremssnfctrsetitem.htm)
- [OutboundEngmtContentRsrc](https://developer.salesforce.com/docs/atlas.en-us.referral_marketing.meta/referral_marketing/referral_api_objects_outboundengmtcontentrsrc.htm)
- [PartyRelationshipGroup](https://developer.salesforce.com/docs/group-membership-households/standard-objects/sforce-api-objects-partyrelationshipgroup.md)
- [PcmtEmssnFctrSet](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_pcmtemssnfctrset.htm)
- [PcmtEmssnFctrSetItem](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_pcmtemssnfctrsetitem.htm)
- [PreliminaryApplicationRef](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/sforce_api_objects_preliminaryapplicationref.htm)
- [Program](https://developer.salesforce.com/docs/atlas.en-us.244.0.nonprofit_cloud.meta/nonprofit_cloud/sforce_api_objects_program.htm)
- [ProgramEnrollment](https://developer.salesforce.com/docs/atlas.en-us.244.0.nonprofit_cloud.meta/nonprofit_cloud/sforce_api_objects_programenrollment.htm)
- [Promotion](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_promotion.htm)
- [RebateClaim](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_rebateclaim.htm)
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
- [WasteFootprint](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_wastefootprint.htm)
- [WasteFootprintItem](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_wastefootprintitem.htm)
- [WstDispoEmssnFctrSet](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_wstdispoemssnfctrset.htm)
- [WstDispoEmssnFctrSetItm](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_wstdispoemssnfctrsetitm.htm)
- [StnryAssetEnrgyUseCnfg](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/tooling_api_objects_bldgenrgyintensitycnfg.htm)
- [Vehicle](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_vehicle.htm)
- [VehicleDefinition](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_vehicledefinition.htm)
- [Visit](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_visit.htm)
