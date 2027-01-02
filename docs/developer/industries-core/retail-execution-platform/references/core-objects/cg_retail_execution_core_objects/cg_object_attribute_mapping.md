---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fef6d47490d36db120db5494aa026f015c3c3858caee64cc86a184215e1752df
title: Object and Attribute Mapping for Enhanced Data Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/cg_object_attribute_mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/cg_object_attribute_mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c06102514e44a06b0a3da0740c62486258db432bff9f380f3f3cd62b8c2e830
products:
  - Consumer Goods
---
# Object and Attribute Mapping for Enhanced Data Model

Maps each Consumer Goods Cloud managed package object and field to its new field name, developer name, data type, description, and default values.

## About This Mapping

This mapping document compares objects and fields between the Consumer Goods Cloud (Managed Package) and the Consumer Goods Cloud Enhanced Platform Data Model.

## Object Mapping

Select an object to see how its fields map from the Consumer Goods Cloud managed package. The Managed Package Entity column lists the managed package entities that the object maps from.

|Object|Managed Package Entity|
|---|---|
|[AccountAccountRelation](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_accountaccountrelation.md)|Account_Relationship__c, Account_Sub_Account__c, Account_Trade_Org_Hierarchy__c|
|[AccountFlattenedHierarchy](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_accountflattenedhierarchy.md)|Flatten_Account_Hierarchy__c|
|[AccountInternalOrgUnit](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_accountinternalorgunit.md)|Account_Extension__c|
|[AccountProductCategoryClsfn](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_accountproductcategoryclsfn.md)|Listing_Classification__c|
|[AccountRole](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_accountrole.md)|Account_Extension__c, Customer_Role_Valid_From__c|
|[AccountTeamMemberPeriod](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_accountteammemberperiod.md)|Account_Manager__c, Substitution__c|
|[AccountVisitSchedulePlan](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_accountvisitscheduleplan.md)|Account_Visit_Setting__c|
|[AsmtTaskDefTemplateIndDef](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_asmttaskdeftemplateinddef.md)|Job_DL_Template_Def_Template__c|
|[AsmtTskDefAcct](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_asmttskdefacct.md)|Job_Definition_List_Account__c|
|[AsmtTskDefActionableList](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_asmttskdefactionablelist.md)|Job_Definition_List_Account_Set__c|
|[AsmtTskDefProdt](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_asmttskdefprodt.md)|Job_Definition_List_Product__c|
|[AsmtTskDefTmpl](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_asmttskdeftmpl.md)|Asset_Template__c, Job_Definition_List_Template__c|
|[AssessmentIndDefinedValue](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_assessmentinddefinedvalue.md)|Data_Type_Option__c|
|[AssessmentIndicatorDefinition](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_assessmentindicatordefinition.md)|Data_Type__c, Job_Definition_Template__c, Job_Template__c, Tour Check|
|[AssessmentTask](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_assessmenttask.md)|Account_Task__c, Asset_Audit__c, Job_List__c, Tour_Tour_Check__c|
|[AssessmentTaskContentDocument](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_assessmenttaskcontentdocument.md)|ContentVersion|
|[AssessmentTaskDefinition](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_assessmenttaskdefinition.md)|Account_Task_Template__c, Asset, Asset_Template__c, Job_Definition_List__c, Tour_Check__c|
|[AssessmentTaskIndDefinition](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_assessmenttaskinddefinition.md)|Job_DL_Job_Definition_Template__c, Tour_Template_Tour_Check__c|
|[Asset](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_asset.md)|Asset|
|[Assortment](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_assortment.md)|Assortment, Historic_Product__c, Warehouse_Product__c|
|[AssortmentListingModule](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_assortmentlistingmodule.md)|Listing_Module__c|
|[AssortmentProdtListMdl](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_assortmentprodtlistmdl.md)|Product_Listing_Module__c|
|[AssortmentProduct](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_assortmentproduct.md)|Assortment, AssortmentProduct, Warehouse_Product__c|
|[AssortmentSpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_assortmentspec.md)|Historic_Product__c, Product_Assortment_Template__c|
|[ContentVersion](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_contentversion.md)|ContentVersion|
|[DigitalSignature](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_digitalsignature.md)|Order_Item_Order_Template_Association, Signature__c|
|[InStoreLocation](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_instorelocation.md)|POS__c|
|[InternalOrganizationUnit](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_internalorganizationunit.md)|Sales_Organization__c|
|[InternalOrgUnitUser](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_internalorgunituser.md)|Custom_Permission_User_Role_Mapping__c, Sales_Organization_User__c, User, User_Setting__c|
|[Location](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_location.md)|Vehicle__c, Vehicle_Warehouse__c, Warehouse__c|
|[LocationAssortment](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_locationassortment.md)|StoreAssortment, Warehouse_Product__c|
|[LocationUserAssignment](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_locationuserassignment.md)|Warehouse_User__c|
|[MerchandisingSection](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_merchandisingsection.md)|POS__c|
|[MobileDeepLink](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_mobiledeeplink.md)|Mobile_Link__c|
|[ObjectTerritory2AssociationPeriod](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_objectterritory2associationperiod.md)|Account_Org_Unit__c|
|[Order](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_order.md)|Order__c|
|[OrderItem](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_orderitem.md)|Order_item__c|
|[OrderItemSpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_orderitemspec.md)|Order_Item_Template__c|
|[OrderSpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_orderspec.md)|Order_Template__c|
|[OrderSpecAssortment](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_orderspecassortment.md)|Product_Assortment_Order_Template__c|
|[OrderSpecOrderItemSpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_orderspecorderitemspec.md)|Order_Item_Order_Template_Association__c|
|[PartyRoleRelation](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_partyrolerelation.md)|Account_Relationship__c, Account_Sub_Account__c, Account_Trade_Org_Hierarchy__c|
|[Presentation](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_presentation.md)|Sales_Folder__c|
|[PresentationLinkedPage](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_presentationlinkedpage.md)|Sales_Folder_Sell_Sheet__c|
|[PresentationPage](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_presentationpage.md)|Sell_Sheet__c|
|[PresentationPartyAccess](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_presentationpartyaccess.md)|Sales_Folder__c|
|[Product2](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_product2.md)|Product2, Product_Hierarchy__c|
|ProductCatalog|Product_Hierarchy__c|
|[ProductCatalogQual](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_productcatalogqual.md)|Product_Hierarchy__c|
|ProductCategory|Product_Hierarchy__c|
|ProductCategoryProduct|Product_Hierarchy__c|
|[ProductInternalOrgUnit](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_productinternalorgunit.md)|Product2, Product_Hierarchy__c|
|[ProductItem](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_productitem.md)|Inventory__c|
|[ProductItemTransaction](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_productitemtransaction.md)|Inventory_Transaction__c|
|[ProductUnitOfMeasure](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_productunitofmeasure.md)|Unit_of_Measure__c|
|[Promotion](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_promotion.md)|Promotion__c|
|[PromotionChannel](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_promotionchannel.md)|Promotion__c, Promotion_Store__c|
|[PromotionPresentation](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_promotionpresentation.md)|Promotion_Sales_Folder__c|
|[PromotionTactic](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_promotiontactic.md)|Tactic__c|
|[PromotionTacticProduct](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_promotiontacticproduct.md)|Tactic_Product__c|
|[PromotionTacticSpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_promotiontacticspec.md)|Tactic_Template__c|
|[RetailListingModule](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_retaillistingmodule.md)|Listing_Module__c|
|[RetailVisitKpi](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_retailvisitkpi.md)|Asset_Audit__c, Retail Visit KPI, Tour_Tour_Check__c, Visit_Job__c|
|[Route](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_route.md)|Route__c, Route_Template__c, Trip_List__c|
|[RoutePoint](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_routepoint.md)|Route_Account__c, Trip_List_Account__c|
|[StoreAssortment](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_storeassortment.md)|Product_Assortment_Store__c, StoreAssortment|
|[TimeSheet](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_timesheet.md)|User_Document__c|
|[TimeSheetEntry](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_timesheetentry.md)|User_Document_Activity__c|
|[TimeSheetEntrySpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_timesheetentryspec.md)|User_Document_Template_Activity__c|
|[TimeSheetSpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_timesheetspec.md)|User_Document_Template__c|
|[Tour](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_tour.md)|Tour__c|
|[TradeDgtSgnSpecSet](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_tradedgtsgnspecset.md)|Order_Item_Order_Template_Association, Signature_Template__c|
|[TradeDgtSignatureSpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_tradedgtsignaturespec.md)|Order_Item_Order_Template_Association, Signature_Flow_Step__c|
|[TradeInternalOrgUnit](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_tradeinternalorgunit.md)|Sales_Organization__c, System_Setting__c, Trigger_Setting__c|
|[TradePromotion](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_tradepromotion.md)|Promotion__c|
|[TradePromotionSpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_tradepromotionspec.md)|Promotion_Template__c|
|[TradePromSpecTacticSpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_tradepromspectacticspec.md)|Promotion_Template_Tactic_Template__c|
|[UserTerritory2AssociationPeriod](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_userterritory2associationperiod.md)|Org_Unit_User__c|
|[Visit](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_visit.md)|Visit|
|[VisitSpec](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_visitspec.md)|Visit_Template__c|


















