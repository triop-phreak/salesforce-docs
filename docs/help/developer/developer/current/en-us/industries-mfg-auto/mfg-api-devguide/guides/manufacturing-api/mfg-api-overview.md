---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d41a97be4bb810616525e2a3013b4d8e18b89b57508006a24ca72767d8252b47
title: Manufacturing Cloud Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-api-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-api-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bb10799336af9428942205224ca3b219a170076deac625c0b8c4b2f6fca4098
products:
  - Manufacturing
---

# Manufacturing Cloud Standard Objects

Manufacturing Cloud data model provides objects and fields to create and manage sales agreements and account forecasts. Use the objects for business negotiations and planning, and get an integrated sales experience.

| Required Editions                                                        |
| ------------------------------------------------------------------------ |
| Manufacturing Cloud is available in Lightning Experience.                |
| Available in: **Enterprise**, **Unlimited**, and **Developer** Editions. |

- **[AccountForecast](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-accountforecast.md)**


    Represents the rolling forecast record of a particular account. The forecast is prepared using data directly from sales agreements, orders, and opportunities. This object is available in API version 47.0 and later.

- **[AccountForecastAdjustment](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-accountforecastadjustment.md)**


    Represents the manual adjustments made to forecast values for a particular account. This object is available in API version 47.0 and later.

- **[AccountForecastPeriodMetric](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-accountforecastperiodmetric.md)**


    Represents records of account metrics which vary by period but are not specific for a product. This object is available in API version 47.0 and later.

- **[AccountProductForecast](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-accountproductforecast.md)**


    Represents the cumulative values for planned quantities, opportunities, and orders of a sales agreement for a given product across all periods in that rolling time period. This object is available in API version 47.0 and later.

- **[AccountProductPeriodForecast](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-accountproductperiodforecast.md)**


    Represents the quantity and revenue information of opportunities, sales agreements, orders, and resultant forecasted quantities for a product in a particular time period of the forecast rolling period. Other than the fields AdjustedForecastQuantity and AdjustedForecastRevenue, no other fields of this object can be updated.  This object is available in API version 47.0 and later.

- **[AcctMgrPeriodicTargetDstr](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/manufacturing-standard-object-account-manager-periodic-target-distribution.md)**


    Represents the target value of each period of an account manager target. It is a foreign key to either an account manager target and an account manager target distribution. It has twelve fields for periods and twelve corresponding fields to hold the target value.  This object is available in API version 49.0 and later.

- **[AcctMgrTarget](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/manufacturing-standard-object-account-manager-target.md)**


    Represents a target created by an account manager. It stores the fiscal year, measure, target value, start date, end date, and assignment information of an account manager target. This object is available in API version 49.0 and later.

- **[AcctMgrTargetDstr](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/manufacturing-standard-object-account-manager-target-distribution.md)**


    Represents the account, product, and price book associated to an account manager target. It is a child object of the [AcctMgrTarget](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/manufacturing-standard-object-account-manager-target.md) object. This object is available in API version 49.0 and later.

- **[AcctMgrTargetMeasure](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/manufacturing-standard-object-account-manager-target-measure.md)**


    Represents the type of measure for an account manager target. This object is a dynamic pick list table, which is referenced in account manager target. It is available in API version 49.0 and later.

- **[AdvAcctForecastAdjPeriod](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advacctforecastadjperiod.md)**


    Represents details about the adjustment period of the advanced account forecast values. This object is available in API version 53.0 and later.

- **[AdvAcctForecastDimension](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advacctforecastdimension.md)**


    Represents information about the dimensions selected for an advanced account forecast set. This object is available in API version 53.0 and later.

- **[AdvAcctForecastDimSource](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advacctforecastdimsource.md)**


    Represents information about the dimensions that can be used by advanced account forecast sets to generate advanced account forecast records. This object is available in API version 53.0 and later.

- **[AdvAcctFrcstDisplayGroup](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advacctfrcstdisplaygroup.md)**


    Represents information about the groups for the advanced account forecast set measures or dimensions. This object is available in API version 54.0 and later.

- **[AdvAcctFrcstDplyGroupItem](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advacctfrcstdplygroupitem.md)**


    Represents information about the items associated with a display group for an advanced account forecast set. This object is available in API version 54.0 and later.

- **[AdvAccountForecastFact](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advaccountforecastfact.md)**


    Represents information about the generated advanced account forecast records. This object is available in API version 53.0 and later.

- **[AdvAcctForecastFactAdj](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advacctforecastfactadj.md)**


    Represents information about adjustments made to advanced account forecast fact records. This object is available in API version 53.0 and later.

- **[AdvAcctForecastMeasureDef](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advacctforecastmeasuredef.md)**


    Represents information about the measures to be displayed in the advanced account forecasts grid for the forecast set. This object is available in API version 53.0 and later.

- **[AdvAccountForecastPeriod](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advaccountforecastperiod.md)**


    Represents information about the periods for which advanced account forecasting is applied.  This object is available in API version 53.0 and later.

- **[AdvAcctForecastPeriodGroup](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advacctforecastperiodgroup.md)**


    Represents information about advanced account forecast period records. This is the parent object of all the related advanced account forecast period records. This object is available in API version 53.0 and later.

- **[AdvAccountForecastSet](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advaccountforecastset.md)**


    Represents a collection of fields to set up an advanced account forecast set. This object is available in API version 53.0 and later.

- **[AdvAcctForecastSetPartner](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advacctforecastsetpartner.md)**


    Represents a junction between an advanced account forecast set and an account. This object is available in API version 53.0 and later.

- **[AdvAcctForecastSetUse](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advacctforecastsetuse.md)**


    Represents a junction between an advanced account forecast set and another object whose record serves as the context for generating forecasts. For example, a manufacturing program or a Sustainability Cloud object’s record can be the context for generating forecasts. This object is available in API version 55.0 and later.

- **[AssetAccountParticipant](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-assetaccountparticipant.md)**


    Represents a junction between the Asset and Account objects describing the association between a participating account and an asset. This object is available in API version 59.0 and later.

- **[AssetContactParticipant](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-assetcontactparticipant.md)**


    Represents a junction between the Asset and Contact objects describing the association between a participating contact and an asset. This object is available in API version 59.0 and later.

- **[AssetMilestone](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-assetmilestone.md)**


    Represents the key events in the lifecycle of an asset, such as manufacturing, registration, or resale. This object is available in API version 58.0 and later.

- **[AssetWarranty](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-assetwarranty.md)**


    Defines the warranty terms applicable to an asset along with any exclusions and extensions. This object is available in Manufacturing Cloud in API version 55.0 and later.

- **[Claim](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-claim.md)**


    Represents a warranty Claim submitted by a partner to a manufacturer, or a supplier recovery claim submitted by the manufacturer to a supplier. This object is available in Manufacturing Cloud in API version 58.0 and later.

- **[ClaimCoverage](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-claimcoverage.md)**


    Represents a causal part in a defective asset that requires repair or replacement. This object is available in Manufacturing Cloud in API version 58.0 and later.

- **[ClaimCoveragePaymentDetail](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-claimcoveragepaymentdetail.md)**


    Represents the claim coverage amount that must be paid to a claimant for a part replaced or replaced or a labor service performed to rectify a causal part in a defective asset. This object is available in Manufacturing Cloud in API version 58.0 and later.

- **[ClaimItem](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-claimitem.md)**


    Represents a defective asset that requires repair or replacement. This object is available in Manufacturing Cloud in API version 58.0 and later.

- **[ClaimParticipant](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-claimparticipant.md)**


    A junction object that associates the Claim object with the Account object. This object represents the participants of a claim. This object is available in Manufacturing Cloud in API version 58.0 and later.

- **[CodeSet](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-codeset.md)**


    Represents various industry defined codes in the context of their systems and versions of those systems. This object is available in Manufacturing Cloud in API version 58.0 and later.

- **[CodesetRelationship](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-codesetrelationship.md)**


    Represents a relationship between a codeset and its related codeset. For example, a labor code associated with a fault code. This object is available in Manufacturing Cloud in API version 58.0 and later.

- **[DealerProdtSearchableField](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-mfgdealerprodtsearchablefield.md)**


    Represents information about dealers selling and, or, servicing products for location-based searches. Helps customers find nearby dealer locations for product purchases and services.  This object is available in API version 65.0 and later.

- **[EngagementAttendee](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-engagement-attendee.md)**


    Represents information about an attendee of an engagement. For example, when a customer initiates an engagement interaction by calling a service representative to inquire about an insurance claim, this object stores information about the customer and the service representative. This object is available in API version 55.0 and later

- **[EngagementInteraction](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-engagement-interaction.md)**


    Represents information about an interaction between a service representative or any other specialist in an organization and the organization’s customer. Engagement interactions can be initiated through communication channels and can cover one or more topics. For example, a customer can initiate an engagement interaction by calling a service representative to inquire about an insurance claim. This object is available in API version 55.0 and later.

- **[Fleet](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-fleet.md)**


    Represents a group of assets used in commercial, service, or transport operations in the manufacturing industry. This object is available in API version 59.0 and later.

- **[FleetAsset](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-fleetasset.md)**


    Represents the relationship between an asset and the fleet to which it belongs. This object is available in API version 59.0 and later.

- **[FleetParticipant](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-fleetparticipant.md)**


    Represents the relationship between a fleet and a participant, such as an account, a contact, or a user. This object is available in API version 59.0 and later.

- **[EngagementTopic](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-engagement-topic.md)**


    Represents information about the topics discussed by a customer and other attendees during an engagement. For example, when a customer initiates an engagement interaction by calling a service representative to inquire about an insurance claim, the topic of the engagement is Claim. This object is available in API version 55.0 and later.

- **[GnrcVstKeyPerformanceInd](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-sforce-api-objects-gnrcvstkeyperformanceind.md)**


    Represents the key performance indicators that can be recorded while performing a task during a visit. You can compare the expected and actual metric values with the key performance indicator records. This object is available in Manufacturing Cloud in API version 56.0 and later.

- **[GenericVisitTask](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-sforce-api-objects-genericvisittask.md)**


    Represents information about a task that can be performed during a visit. This object is available in Manufacturing Cloud in API version 56.0 and later.

- **[GenericVisitTaskContext](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-sforce-api-objects-genericvisittaskcontext.md)**


    Represents the context or purpose for a generic visit task. This object is available in Manufacturing Cloud in API version 56.0 and later.

- **[GnrcVstTaskContextRelation](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-sforce-api-objects-gnrcvsttaskcontextrelation.md)**


    Represents common attributes used for a visit task and a visit task context. This object is available in Manufacturing Cloud in API version 56.0 and later.

- **[GRNItemBatchUnusableQtyDtl](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-sforce-api-objects-grnitembatchunusableqtydtl.md)**


    Represents the information about a Goods Received Note (GRN) item's product batch quantity by physical state, recording how many units within the batch fall into the unusable status, and the reason such as damaged, expired, lost, or stolen. Helps distributors keep track of the unavailable inventory in a product batch for manufacturing business operations. This object is available in API version 68.0 and later.

- **[GRNItemProductionBatch](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-sforce-api-objects-grnitemproductionbatch.md)**


    Represents production batch level details for a Goods Received Note (GRN) item, including quantities received, accepted, and damaged for a specific batch number. This object is available in API version 67.0 and later.

- **[GRNItemSerializedProduct](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-sforce-api-objects-grnitemserializedproduct.md)**


    Represents an individual serialized unit received against a Goods Received Note (GRN) item, which associates a specific serial number with the receipt and indicates whether the unit is damaged.. This object is available in API version 67.0 and later.

- **[GRNItemUnusableQtyDetail](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-sforce-api-objects-grnitemunusableqtydetail.md)**


    Represents the information about a Goods Received Note (GRN) item's quantity by physical state, recording how many units fall into the unusable status, and the reason such as damaged, expired, lost, or stolen. Helps distributors keep track of the unavailable inventory for manufacturing business operations. This object is available in API version 68.0 and later.

- **[GoodsReceivedNote](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-goodsreceivednote.md)**


    Represents a record created by the buyer to confirm the delivery of goods from a supplier. It is used to verify that the received items match the purchase order. This object is available in API version 65.0 and later.

- **[GoodsReceivedNoteItem](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-goodsreceivednoteitem.md)**


    Represents a single line entry on the Goods Received Note (GRN) that details the receiving status of a specific product. It records the total quantity received and indicates how many units were damaged, short-delivered, or received in excess of the purchase order. This object is available in API version 65.0 and later.

- **[InventoryBatchItemReservation](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-inventorybatchitemreservation.md)**


    Represents the inventory reservation for a specific product batch associated with a given item reservation source. This object is available in API version 67.0 and later.

- **[InventoryCntSerializedProdt](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-inventorycntserializedprodt.md)**


    Represents a serialized product in an inventory count. This object is available in API version 63.0 and later.

- **[InventoryCountAssessment](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-inventorycountassessment.md)**


    Represents an inventory count performed at a location. This object is available in API version 63.0 and later.

- **[InventoryCountPlan](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-inventorycountplan.md)**


    Represents a plan to count inventory at a location. This object is available in API version 63.0 and later.

- **[InventoryCountPlanItem](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-inventorycountplanitem.md)**


    Represents a product in an inventory plan. Inventory Count Plan Item is the child object of Inventory Count Plan. This object is available in API version 63.0 and later.

- **[InventoryCountProductItem](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-inventorycountproductitem.md)**


    Represents the inventory count of a product at a location. Inventory Count Product Item is a child object of Inventory Count. This object is available in API version 63.0 and later.

- **[InventoryCntProdtBatchItem](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-inventorycntprodtbatchitem.md)**


    Represents the inventory count of a batch of a product at a location. This object is available in API version 55.0 and later.

- **[InvItemInstanceReservation](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-inviteminstancereservation.md)**


    Represents the inventory reservation for a specific item instance for a given item reservation source. This object is available in API version 67.0 and later.

- **[InventoryOperation](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-inventory-operation.md)**


    Represents operations performed on the inventory, such as transfers, disbursements, or adjustments. This object is available in API version 65.0 and later.

- **[InventoryReplenishmentPolicy](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-inventoryreplenishmentpolicy.md)**


    Represents a policy for replenishing inventory when the inventory quantity reaches a minimum level. This object is available in API version 63.0 and later.

- **[LeadPreferredSeller](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-leadpreferredseller.md)**


    Represents the relationship between a lead and the dealer account that the lead selects, or the relationship between a lead and the account that provides the lead. This object is available in API version 65.0 and later.

- **[ManufacturingProgram](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-manufacturingprogram.md)**


    Represents information about a manufacturing program. For example, Verican X program for Verican Account to manufacture auto components for their upcoming concept vehicle, staring from 01-Jan-2022 and valid until 01-Dec-2024. This object is available in API version 55.0 and later.

- **[MfgProgramCpntFrcstFact](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-mfgprogramcpntfrcstfact.md)**


    Represents information about the generated manufacturing program component forecast records. This object is available in API version 55.0 and later.

- **[MfgProgramForecastFact](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-mfgprogramforecastfact.md)**


    Represents information about the generated manufacturing program forecast records. This object is available in API version 55.0 and later.

- **[MfgProgramTemplate](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-mfgprogramtemplate.md)**


    Represents information about the templates associated with a manufacturing program. This object is available in API version 55.0 and later.

- **[MfgPgmCpntFrcstFactOpptySchd](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-mfgpgmcpntfrcstfactopptyschd.md)**


    Represents a junction between the forecast and opportunity line item schedule objects, providing details on the relationship between forecast data and corresponding sales order schedules. This object is available in API version 55.0 and later.

- **[MfgProgramTemplateItem](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-mfgprogramtemplateitem.md)**


    Represents information about the transformation type associated with a manufacturing program template. This object is available in API version 55.0 and later.

- **[MfgProgramVariantFrcstFact](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-mfgprogramvariantfrcstfact.md)**


    Represents information about the generated manufacturing program product variant forecast records. This object is available in API version 55.0 and later.

- **[OpportunityPreferredSeller](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-opportunitypreferredseller.md)**


    Represents the relationship between an opportunity and a dealer account, or the relationship between an opportunity and the account that provided the lead from which the opportunity was created. This object is available in API version 65.0 and later.

- **[ProductionBatch](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productionbatch.md)**


    Represents the batch of homogeneous products manufactured in the same production line. This object is available in API version 65.0 and later.

- **[ProductBatchItem](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productbatchitem.md)**


    Represents the details about the product items in each batch. This object is available in API version 65.0 and later.

- **[ProductBatchItemQuantityDtl](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productbatchitemquantitydtl.md)**


    Represents information about unusable units within a product batch item, recording the quantity affected and the specific reason for unusability, such as damaged, expired, lost, or stolen. Helps the distributor's operations team track batch-level stock that must be set aside for write-offs, returns, or disposal rather than allocated to orders. This object is available in API version 68.0 and later.

- **[ProductConsumed](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productconsumed.md)**


    Represents an item from your product inventory that was used to complete a work order or work order line item. This object is available in API version 60.0 and later.

- **[ProductConsumedState](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productconsumedstate.md)**


    Represents an action taken to associate a serialized product with a product transfer. The new state is a result of the action. A product transfer state record is created when serialized products are attached to the product transfer. This object is available in API version 60.0 and later.

- **[ProductFaultCode](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productfaultcode.md)**


    Represents a relationship between a product or product family and the fault code. This object is available in API version 58.0 and later.

- **[ProductInventoryBatchSearchableField](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productinventorybatchsearchfield.md)**


    Represents production batch data used for inventory search, including batch item details for a specific location. This data serves as the basis for Criteria-Based and Filter Search, which combines batch details with standard inventory dimensions. This object is available in API version 47.0 and later.

- **[ProductInvSearchableField](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productinvsearchablefield.md)**


    Represents a dataset on inventory information that's the basis for searching product inventory. Contains multiple fields from Product Item and related objects. This object is available in API version 62.0 and later.

- **[ProductItem](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productitem.md)**


    Represents the stock of a product at a particular inventory location, such as a warehouse or a distribution lot. Product item records represent your inventory. A product item is associated with an inventory location and stores the quantity of products at that location. This object is available in API version 60.0 and later.

- **[ProductItemAddlTrxn](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-sforce-api-objects-productitemaddltrxn.md)**


    Represents an individual transaction that records a change in the state and quantity of a specific product item. This object is available in API version 67.0 and later.

- **[ProductItemQuantityDetail](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productitemquantitydetail.md)**


    Represents the quantity of a product item by state, such as incoming or unusable, and the physical state of those units, such as damaged or expired. This object is available in API version 68.0 and later.

- **[ProductItemTransaction](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productitemtransaction.md)**


    Represents an action taken on a product item. Product item transactions track when a product is consumed, replenished, adjusted, or transferred. Product item transactions are auto-generated records that specify the quantity of products impacted by the action. This object is available in API version 60.0 and later.

- **[ProductLaborCode](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productlaborcode.md)**


    Represents a junction between the labor code that's applicable to a product or product family and the required standard effort. This object is available in API version 58.0 and later.

- **[ProductRelatedMaterial](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productrelatedmaterial.md)**


    Represents information about the components of a product. This object is available in API version 55.0 and later.

- **[ProductRequest](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productrequest.md)**


    Represents a request or an order for products to and from specific inventory locations. This object is available in API version 60.0 and later.

- **[ProductRequestLineItem](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productrequestlineitem.md)**


    Represents a product that’s requested as a part of a product request. Product request line items are components of product requests. Each line item is associated with a specific product being requested. This object is available in API version 60.0 and later.

- **[ProductRequired](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productrequired.md)**


    Represents a product that is needed to complete a work order or work order line item. This object is available in API version 60.0 and later.

- **[ProductRqmtSpec](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productrqmtspec.md)**


    Defines a complete set of requirements. It captures key information such as the associated Account and Contact, tracks its overall lifecycle status, and acts as the parent for all related requirement items and their versions. This object is available in API version 65.0 and later.

- **[ProductRqmtSpecItem](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productrqmtspecitem.md)**


    Represents a specific and measurable requirement within a requirement specification for a requested product. Defines what must be delivered and how to verify its fulfilment. This object is available in API version 65.0 and later.

- **[ProductRqmtSpecVersion](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productrqmtspecversion.md)**


    Represents a specific, numbered snapshot of a Requirement Specification at a particular time, outlining the purpose, scope, constraints, and validation methods. This object is available in API version 65.0 and later.

- **[ProductServiceCampaign](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productservicecampaign.md)**


    Represents a set of activities to be performed for a product service campaign. For example, a recall of products due to potential safety hazards or an upgrade of products to comply with legal regulations. This object is available in API version 61.0 and later.

- **[ProductServiceCampaignItem](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productservicecampaignitem.md)**


    Represents an item, such as an asset or a serialized product, that’s included in a product service campaign. This object is available in API version 61.0 and later.

- **[ProductSvcCampaignDef](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productsvccampaigndef.md)**


    Represents information about the product or part that is impacted in a product service campaign. Stores the granular details related to product faults, facilitating efficient execution of the product service campaign. This object is available in API version 65.0 and later.

- **[ProductSvcCampaignGrpDef](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productsvccampaigngrpdef.md)**


    Represents information about product service campaign definitions within groups based on attributes, such as the origin, status, or consequences of a campaign. Helps compliance officers define the scope and type of a product service campaign group before execution. This object is available in API version 65.0 and later.

- **[ProdtSvcCmpnGrpDefCausalItm](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-prodtsvccmpngrpdefcausalitm.md)**


    Represents information about the impacted item that caused the service campaign to be initiated, such as an airbag that needs to be repaired or replaced. Stores the granular details related to the causal item, facilitating efficient execution of the product service campaign. This object is available in API version 65.0 and later.

- **[ProdtSvcCmpnGrpDefPtnr](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-prodtsvccmpngrpdefptnr.md)**


    Represents information about the coordinating partner, such as a supplier or a distributor, that needs to be communicated regarding a particular product service campaign. Stores the granular details related to the partner, such as the channel of communication with them, facilitating efficient execution of the product service campaign. This object is available in API version 65.0 and later.

- **[ProdtSvcCmpnDefPtnrInv](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-prodtsvccmpndefptnrinv.md)**


    Represents information about the partner-held inventory of the items that are impacted by a product service campaign. Stores the granular details, such as inventory status and impacted unit count, facilitating simplified tracking and efficient execution of the product service campaign. This object is available in API version 65.0 and later.

- **[ProdtSvcCmpnDefRelaCausalItm](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-prodtsvccmpndefrelacausalitm.md)**


    Represents information about the cause associated with a product service campaign definition. Helps to efficiently identify and map faulty parts to the products that need to be repaired or replaced through the product service campaign. This object is available in API version 65.0 and later.

- **[ProdtSvcCmpnPreferredPartner](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-prodtsvccmpnpreferredpartner.md)**


    Represents information about the most appropriate partner to execute a product service campaign within a specific geographic area. Helps to map and allocate service providers to minimize costs and turnaround time,facilitating efficient execution of the product service campaign. This object is available in API version 65.0 and later.

- **[ProdtSvcCmpnWorkType](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-prodtsvccmpnworktype.md)**


    Represents information about the eligible work types that can be associated with a product service campaign. Helps to identify and track the work types related to the impacted items, facilitating efficient execution of the product service campaign. This object is available in API version 65.0 and later.

- **[ProductTransfer](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-producttransfer.md)**


    Represents the transfer or the movement of a product item between two inventory locations. This object is available in API version 60.0 and later.

- **[ProductTransferState](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-producttransferstate.md)**


    Represents an action taken to associate a serialized product with a product transfer. The new state is a result of the action. A product transfer state record is created when serialized products are attached to the product transfer. This object is available in API version 60.0 and later.

- **[ProductWarrantyTerm](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productwarrantyterm.md)**


    Defines the relationship between a product or product family and a warranty term. This object is available in Manufacturing Cloud in API version 55.0 and later.

- **[PurchaseOrder](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-purchaseorder.md)**


    Represents the Purchase Order entity that captures a formal request from a Buyer to a Supplier to supply goods or services. It is identified by a unique PurchaseOrderNumber and tracks the order's lifecycle via a StatusCode. It defines commercial terms like the TotalAmount, BillingAccount, and the governing PriceBook. This object is available in API version 65.0 and later.

- **[PurchaseOrderItem](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-purchaseorderitem.md)**


    Represents an individual line on a parent Purchase Order, detailing a specific product or service being procured. It captures the core transactional data including the Quantity, UnitPrice, a reference to the Product, and the calculated LineTotal. This object is available in API version 65.0 and later.

- **[ReturnOrder](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-returnorder.md)**


    Represents the repair, return, or recall of product items. This object is available in API version 60.0 and later.

- **[ReturnOrderLineItem](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-returnorderlineitem.md)**


    Represents a product that is returned, recalled, or repaired as part of a return order. This object is available in API version 60.0 and later.

- **[SalesAgreement](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-salesagreement.md)**


    Represents a long-term agreement between a buyer and a seller to negotiate price and volume of products.This object is available in API version 47.0 and later.

- **[SalesAgreementProduct](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-salesagreementproduct.md)**


    Represents the total quantity or amount and the default pricing information of a product or category across the total time period of the sales agreement.This object is available in API version 47.0 and later.

- **[SalesAgreementProdSchdAdj](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-salesagreementprodschdadjustment.md)**


    Represents the manual adjustments made to metric values for a sales agreement product schedule. This object is available in API version 47.0 and later.

- **[SalesAgreementProductSchedule](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-salesagreementproductschedule.md)**


    Represents the quantity or amount and the pricing information of a product or category for a particular schedule of the sales agreement. This object is available in API version 47.0 and later.

- **[SalesAgreeProductAttribute](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-salesagreeproductattribute.md)**


    Represents a virtual object that stores the key-value pairs for attributes of sales agreement products. This object is available in API version 60.0 and later.

- **[SalesContractLine](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-salescontractline.md)**


    Stores a contract's product information, including price, quantity, and components covered. This object is available in API version 59.0 and later.

- **[SampleRequest](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-samplerequest.md)**


    Represents a request for product samples, including customer account details, request date and status. This object is available in API version 65.0 and later.

- **[SampleRequestItem](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-samplerequestitem.md)**


    Represents information on items associated with a sample request, including details such as product, custom specifications, quantity and price. This object is available in API version 65.0 and later.

- **[SellerProduct](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-sellerproduct.md)**


    Represents information about the products associated with a seller. Provides insight into product availability, production details, and the seller's role for the product, such as for sales or for service. This object is available in API version 65.0 and later.

- **[SerializedProduct](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-serializedproduct.md)**


    Records serial numbers for each product in an inventory. This object is available in API version 60.0 and later.

- **[SerializedProductTransaction](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-serializedproducttransaction.md)**


    Represents a change in the state of a serialized product. This object is available in API version 60.0 and later.

- **[Shipment](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-shipment.md)**


    Represents a product item that’s in transit between two inventory locations. This object is available in API version 60.0 and later.

- **[ShipmentItem](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-shipmentitem.md)**


    Represents a product that’s included in a shipment. This object is available in API version 60.0 and later.

- **[Supplier](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-supplier.md)**


    Represents information about a supplier that a manufacturer procures product parts and components from. This object is available in API version 59.0 and later.

- **[SupplierProduct](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-supplierproduct.md)**


    Represents information about a product that’s procured from a supplier. This object is available in API version 59.0 and later.

- **[StockRotationExecution](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-stockrotationexecution.md)**


    Represents a stock rotation rebate activity, recording affected inventory and partner information for rebate claim processing. This object is available in API version 65.0 and later.

- **[StockRotationExecutionItem](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-stockrotationexecutionitem.md)**


    Represents the affected partner inventory in a stock rotation rebate execution, used to determine claim eligibility. This object is available in API version 65.0 and later.

- **[Visit](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-visit.md)**


    Represents information about a visit that a manager schedules for a field rep to perform, usually at distributor, supplier, and partner locations. This object is available in API version 56.0 and later.

- **[WarrantyTerm](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-warrantyterm.md)**


    Represents warranty terms defining the labor, parts, and expenses covered, along with any exchange options, provided to rectify issues with products. This object is available in Manufacturing Cloud in API version 55.0 and later.

- **[WarrantyTermCoverage](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-warrantytermcoverage.md)**


    Represents a junction between the warranty term coverage and a product or codeset, such as the repair code or labor code. This object is available in API version 58.0 and later.

- **[WorkOrderDiagnosis](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-workorderdiagnosis.md)**


    Represents the diagnosis details of the Work Order that the user records during depot repair.
