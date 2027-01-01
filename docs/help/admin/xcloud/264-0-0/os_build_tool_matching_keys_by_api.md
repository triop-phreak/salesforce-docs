---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ab4aa21b80cbf84331f44b83082f90d4b93a219fc4013a12e8d1e70fd9cbf57
title: Matching Key by Object API (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_build_tool_matching_keys_by_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_matching_keys_by_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a876fd764c0ca2b921590c9a8ae1e9cbb1e0feebf6c2df59119bbc3a11e7a5e
description: For the managed package runtime, you can find the matching key fields by the Object API.
products:
  - Omnistudio
release: "264"
---
# Matching Key by Object API (Managed Package)

For the managed package runtime, you can find the matching key fields by the Object API.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

 
| Object API Name | Matching Key Fields |
| --- | --- |
| %vlocity\_namespace%\_\_Attribute\_\_c | %vlocity\_namespace%\_\_Code\_\_c |
| %vlocity\_namespace%\_\_AttributeAssignment\_\_c | %vlocity\_namespace%\_\_ObjectId\_\_c, %vlocity\_namespace%\_\_AttributeId\_\_c, %vlocity\_namespace%\_\_IsOverride\_\_c |
| %vlocity\_namespace%\_\_AttributeAssignmentRule\_\_c | Name |
| %vlocity\_namespace%\_\_AttributeCategory\_\_c | %vlocity\_namespace%\_\_Code\_\_c |
| %vlocity\_namespace%\_\_CalculationMatrix\_\_c | Name |
| %vlocity\_namespace%\_\_CalculationMatrixVersion\_\_c | %vlocity\_namespace%\_\_VersionNumber\_\_c, %vlocity\_namespace%\_\_CalculationMatrixId\_\_c |
| %vlocity\_namespace%\_\_CalculationProcedure\_\_c | Name |
| %vlocity\_namespace%\_\_CalculationProcedureVersion\_\_c | %vlocity\_namespace%\_\_VersionNumber\_\_c, %vlocity\_namespace%\_\_CalculationProcedureId\_\_c |
| %vlocity\_namespace%\_\_Catalog\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_CatalogProductRelationship\_\_c | %vlocity\_namespace%\_\_CatalogId\_\_c, %vlocity\_namespace%\_\_Product2Id\_\_c |
| %vlocity\_namespace%\_\_CatalogRelationship\_\_c | %vlocity\_namespace%\_\_ChildCatalogId\_\_c, %vlocity\_namespace%\_\_ParentCatalogId\_\_c |
| %vlocity\_namespace%\_\_ContextAction\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_ContextDimension\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_ContextScope\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_ContractType\_\_c | Name |
| %vlocity\_namespace%\_\_ContractTypeSetting\_\_c | Name, %vlocity\_namespace%\_\_ContractTypeId\_\_c |
| %vlocity\_namespace%\_\_DocumentClause\_\_c | Name |
| %vlocity\_namespace%\_\_DocumentTemplate\_\_c | %vlocity\_namespace%\_\_ExternalID\_\_c |
| %vlocity\_namespace%\_\_DRBundle\_\_c | Name |
| %vlocity\_namespace%\_\_DRMapItem\_\_c | %vlocity\_namespace%\_\_MapId\_\_c |
| %vlocity\_namespace%\_\_Element\_\_c | %vlocity\_namespace%\_\_OmniScriptId\_\_c, Name |
| %vlocity\_namespace%\_\_EntityFilter\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_InterfaceImplementation\_\_c | Name |
| %vlocity\_namespace%\_\_InterfaceImplementationDetail\_\_c | %vlocity\_namespace%\_\_InterfaceId\_\_c, Name |
| %vlocity\_namespace%\_\_ObjectClass\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_ObjectRuleAssignment\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_ObjectLayout\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_OfferingProcedure\_\_c | Name |
| %vlocity\_namespace%\_\_Picklist\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_PicklistValue\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_PriceList\_\_c | %vlocity\_namespace%\_\_Code\_\_c |
| %vlocity\_namespace%\_\_PriceListEntry\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_PricingElement\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_PricingVariable\_\_c | %vlocity\_namespace%\_\_Code\_\_c |
| %vlocity\_namespace%\_\_ProductChildItem\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_ProductConfigurationProcedure\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_ProductRelationship\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_Promotion\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_PromotionItem\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_PublicProgram\_\_c | Name |
| %vlocity\_namespace%\_\_QueryBuilder\_\_c | Name |
| %vlocity\_namespace%\_\_Rule\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_StoryObjectConfiguration\_\_c | Name |
| %vlocity\_namespace%\_\_TimePlan\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_TimePolicy\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_UIFacet\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_UISection\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_VlocityAction\_\_c | Name |
| %vlocity\_namespace%\_\_VlocityAttachment\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_VlocityCard\_\_c | Name, %vlocity\_namespace%\_\_Author\_\_c, %vlocity\_namespace%\_\_Version\_\_c |
| %vlocity\_namespace%\_\_VlocityFunction\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_VlocityFunctionArgument\_\_c | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| %vlocity\_namespace%\_\_VlocitySearchWidgetActionsSetup\_\_c | %vlocity\_namespace%\_\_VlocityActionId\_\_c, %vlocity\_namespace%\_\_VlocitySearchWidgetSetupId\_\_c, %vlocity\_namespace%\_\_ActionType\_\_c |
| %vlocity\_namespace%\_\_VlocitySearchWidgetSetup\_\_c | Name |
| %vlocity\_namespace%\_\_VlocityState\_\_c | Name, %vlocity\_namespace%\_\_DTPStateModelName\_\_c |
| %vlocity\_namespace%\_\_VlocityStateModel\_\_c | %vlocity\_namespace%\_\_ObjectAPIName\_\_c, %vlocity\_namespace%\_\_FieldAPIName\_\_c, %vlocity\_namespace%\_\_TypeFieldName\_\_c, %vlocity\_namespace%\_\_TypeFieldValue\_\_c |
| %vlocity\_namespace%\_\_VlocityStateModelVersion\_\_c | %vlocity\_namespace%\_\_VersionNumber\_\_c, %vlocity\_namespace%\_\_StateModelId\_\_c |
| %vlocity\_namespace%\_\_VlocityUILayout\_\_c | Name, %vlocity\_namespace%\_\_Version\_\_c, %vlocity\_namespace%\_\_Author\_\_c |
| %vlocity\_namespace%\_\_VlocityUITemplate\_\_c | Name, %vlocity\_namespace%\_\_Author\_\_c, %vlocity\_namespace%\_\_Version\_\_c |
| %vlocity\_namespace%\_\_VqMachine\_\_c | Name |
| %vlocity\_namespace%\_\_VqMachineResource\_\_c | %vlocity\_namespace%\_\_VqMachineId\_\_c, %vlocity\_namespace%\_\_VqResourceId\_\_c |
| %vlocity\_namespace%\_\_VqResource\_\_c | Name |
| Document | DeveloperName |
| Pricebook2 | Name |
| PricebookEntry | Product2Id, Pricebook2Id, CurrencyIsoCode |
| Product2 | %vlocity\_namespace%\_\_GlobalKey\_\_c |
| RecordType | DeveloperName, SobjectType |
| User | Email |