---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af79f0e3056bdbeae740d91ce661fbbf4b11c8c52c0d6192e25fb98c14b2da64
title: OrderSpec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/object_mapping_orderspec.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_orderspec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ece568b355a8617945a7eaee523505f48e4cfddd33b42e090cbc43cb10ff653a
products:
  - Consumer Goods
---

# OrderSpec



|Managed Package Object|Managed Package Field|Field Name|Field Developer Name|
|---|---|---|---|
|`Order_Template__c`|`Name`|Name|`Name`|
|`Order_Template__c`|`Active__c`|Active|`IsActive`|
|`Order_Template__c`|`Add_Former_Items__c`|Include Former Items|`DoesIncludeFormerItem`|
|`Order_Template__c`|`Allow_Header_Discount__c`|Allow Header Discount|`DoesAllowHdrDiscount`|
|`Order_Template__c`|`Allowed_Orderer_Types__c`|Allowed Orderer Types|`AllowedOrdererTypes`|
|`Order_Template__c`|`Barcode_Scan_Behavior__c`|Barcode Scan Behavior|`BarcodeScanBehavior`|
|`Order_Template__c`|`Can_Purchase_Number_Update_Allowed__c`|Update Purchase Number|`CanUpdatePurchaseNumber`|
|`Order_Template__c`|`Cancel_Reason_Required__c`|Cancellation Reason Required|`IsCnclReasonRequired`|
|`Order_Template__c`|`Cancel_Reason__c`|Cancellation Reasons|`CnclReasons`|
|`Order_Template__c`|`Capture_Release_Time__c`|Capture Release Time|`ShouldCaptrReleaseTime`|
|`Order_Template__c`|`Check__c`|Check Delivery Date|`ShouldChkDeliveryDate`|
|`Order_Template__c`|`Consider_Field_Availability__c`|Consider Product Field Status|`IsProdtFldStatusConsidered`|
|`Order_Template__c`|`Consider_History_In_Days__c`|Lookback Period In Days|`LookbackPeriodInDays`|
|`Order_Template__c`|`Consider_Inventory__c`|Include Inventory|`ShouldIncludeInventory`|
|`Order_Template__c`|`Consider_Lead_Time__c`|Consider Lead Time|`ShouldConsiderLeadTime`|
|`Order_Template__c`|`Consider_Listing__c`|Include Authorization List|`IncludeAuthorizationList`|
|`Order_Template__c`|`Consider_Modification_Reason__c`|Consider Modification Reason|`ShouldConsidrModReason`|
|`Order_Template__c`|`Consider_OoS__c`|Include Out of Stock|`IncludeOutOfStock`|
|`Order_Template__c`|`Consider_Promotion__c`|Include Promotions|`IncludePromotions`|
|`Order_Template__c`|`Consider_Saturday__c`|Consider Saturday|`ShouldConsiderSaturday`|
|`Order_Template__c`|`Consider_Stock__c`|Display Stock|`IsStockDisplayed`|
|`Order_Template__c`|`Consider_Sunday__c`|Consider Sunday|`ShouldConsiderSunday`|
|`Order_Template__c`|`Creation_Platform__c`|Creation Platform|`CreationPlatform`|
|`Order_Template__c`|`Deletion_Allowed__c`|Deletion Allowed|`IsDeletionAllowed`|
|`Order_Template__c`|`Delivery_Date_Calculation__c`|Delivery Date Calculation|`DeliveryDateCalculation`|
|`Order_Template__c`|`Description__c`|Description|`Description`|
|`Order_Template__c`|`Disposal_List_Proposal__c`|Disposal List Proposal|`DisposalListProposal`|
|`Order_Template__c`|`Document_Transaction_Type__c`|Document Transaction Type|`DocumentTransactionType`|
|`Order_Template__c`|`Document_Type__c`|Document Type|`DocumentType`|
|`Order_Template__c`|`Flat_Item_List_Grouping__c`|Mobile Product Level Grouping|`MobileProductLevelGrouping`|
|`Order_Template__c`|`Inventory_Filter__c`|Consider Inventory Filter|`IsInventoryFilterConsidered`|
|`Order_Template__c`|`Manual_Adjustment__c`|Allow Delivery Date Adjustment|`DoesAllowDlvrDateAdj`|
|`Order_Template__c`|`Max_Lead_Time__c`|Maximum Lead Time|`MaxLeadTime`|
|`Order_Template__c`|`Max_Order_Value__c`|Maximum Order Value|`MaxOrderValue`|
|`Order_Template__c`|`Min_Lead_Time__c`|Minimum Lead Time|`MinLeadTime`|
|`Order_Template__c`|`Min_Order_Value__c`|Minimum Order Value|`MinOrderValue`|
|`Order_Template__c`|`Mobility_Relevant__c`|Mobility Relevant|`IsMobileRelevant`|
|`Order_Template__c`|`Promotion_Filter_Selection__c`|Auto Select Promotion|`ShouldAutoSelectPromotion`|
|`Order_Template__c`|`Sales_Document_Assortment_Filter__c`|Consider Order Specification Assortment Filter|`IsOrderSpecAsrmtFltrCsdn`|
|`Order_Template__c`|`Sales_Document_Assortment__c`|Include Order Specification Assortments|`IsOrderSpecAsrmtIncluded`|
|`Order_Template__c`|`Sales_Org__c`|Internal Organization Unit|`InternalOrganizationUnit`|
|`Order_Template__c`|`Sort__c`|Display Sequence|`DisplaySequence`|
|`Order_Template__c`|`Special_Order_Handling__c`|Special Order Handling|`SpecialOrderHandling`|
|`Order_Template__c`|`Sync_Options__c`|Sync Trigger Option|`SyncTriggerOption`|
|`Order_Template__c`|`Use_Customer_Document_TA_Type__c`|Customer Sales Document Transaction Type|`ShouldCustSlsDocTrxnType`|
|`Order_Template__c`|`Valid_From__c`|Valid From|`ValidFrom`|
|`Order_Template__c`|`Valid_Thru__c`|Valid To|`ValidTo`|
| | |Usage Type|`UsageType`|
| | |Referenced Approval Status|`ReferencedApprovalStatus`|
| | |Location Authorization List|`IsLocationAuthListEnabled`|
|`Order_Template__c`|`User_Roles__c`|User Roles|`UserRoles`|
|`Order_Template__c`|`Generate_Pricing_Information__c`|Store Pricing Information|`IsPricingInfoStored`|
|`Order_Template__c`|`Generate_Pricing_Log__c`|Generate Pricing Log|`IsPricingLogGenerated`|
|`Order_Template__c`|`Pricing_Date__c`|Price Calculation Date Source|`PriceCalcDateSource`|
|`Order_Template__c`|`Pricing_Type__c`|Pricing Type|`PricingType`|
|`Order_Template__c`|`Recalculation_Required__c`|Pricing Recalculation Policy|`PricingRecalculationPolicy`|
|`Order_Template__c`|`Consider_Quantity_Suggestion__c`|Quantity Preset Method|`QuantityPresetMethod`|
|`Order_Template__c`|`Hide_Wholesaler__c`|Display Wholesaler|`ShouldDisplayWholesaler`|
|`Order_Template__c`| |Price Calculation Mode|`PriceCalculationMode`|
|`Order_Template__c`| |Default Product View Type|`DefaultProductViewType`|
|`Order_Template__c`|`Product_Check_In_Policy__c`|Product Check In Policy|`ProductCheckInPolicy`|
|`Order_Template__c`|`Id_Generation__c`|Id Generation|`IdGeneration`|
|`Order_Template__c`|`Invoice_Id_Generation__c`|Invoice Id Generation|`InvoiceIdGeneration`|
|`Order_Template__c`|`Invoice_Number_Definition__c`|Invoice Number Definition|`InvoiceNumberDefinition`|
|`Order_Template__c`|`Consider_Selectable_Promotion__c`| | |
|`Order_Template__c`|`Generate_Pricing_Information__c`| | |
|`Order_Template__c`|`Generate_Pricing_Log__c`| | |
|`Order_Template__c`|`Notify_Outdated_Calculation__c`| | |
|`Order_Template__c`|`Pricing_Date__c`| | |
|`Order_Template__c`|`Pricing_Type__c`| | |
|`Order_Template__c`|`Recalculation_Required__c`| | |
|`Order_Template__c`|`Allow_Competitor_Products__c`|Allow Competitor Products|`DoesAllowCptrProduct`|

**Deprecated Fields**

|Managed Package Object|Managed Package Field|
|---|---|
|`Order_Template__c`|`Listing_Finding__c`|
|`Order_Template__c`|`Signature_Template__c`|
|`Order_Template__c`|`Wholesaler_Required__c`|
|`Order_Template__c`|`Number_Of_Historic_Quantities__c`|
|`Order_Template__c`|`Quantity_Rounding__c`|
|`Order_Template__c`|`Customer_Selling_Assortment__c`|
|`Order_Template__c`|`Selling_Assortment_Filter__c`|
|`Order_Template__c`|`List_Option__c`|
|`Order_Template__c`|`Report__c`|
|`Order_Template__c`|`Release_Platform__c`|
|`Order_Template__c`|`Notify_Outdated_Calculation__c`|
|`Order_Template__c`|`Item_Presetting_Policy__c`|
|`Order_Template__c`|`Check_Out_Type__c`|
|`Order_Template__c`|`System_Number__c`|
|`Order_Template__c`|`Workflow__c`|
|`Order_Template__c`|`Generate_Rewards_Log__c`|
|`Order_Template__c`|`Payment_Modification_Reason__c`|
|`Order_Template__c`|`Is_Partial_Payment_Allowed__c`|
|`Order_Template__c`|`Number_Of_Main_Associations__c`|
|`Order_Template__c`|`Product_Selector_Groups__c`|
|`Order_Template__c`|`Compute_Price__c`|
|`Order_Template__c`|`Use_Built_In_Pricing__c`|
|`Order_Template__c`|`Calculation_Schema__c`|
|`Order_Template__c`|`Price_Type__c`|
|`Order_Template__c`|`Inventory_Reference_1__c`|
|`Order_Template__c`|`Inventory_Reference_2__c`|
|`Order_Template__c`|`Inventory_Reference_3__c`|
|`Order_Template__c`|`Inventory_Reference_4__c`|
|`Order_Template__c`|`Inventory_Reference_5__c`|
|`Order_Template__c`|`Add_Items_Json__c`|
|`Order_Template__c`|`Description_Language_1__c`|
|`Order_Template__c`|`Description_Language_2__c`|
|`Order_Template__c`|`Description_Language_3__c`|
|`Order_Template__c`|`Description_Language_4__c`|
|`Order_Template__c`|`Free_Items_Json__c`|
|`Order_Template__c`|`Item_Input_Required__c`|
|`Order_Template__c`|`Listing_Finding_Date__c`|
|`Order_Template__c`|`Order_Details_Json__c`|
|`Order_Template__c`|`Order_Items_Json__c`|
|`Order_Template__c`|`Order_Page_Header_Json__c`|
|`Order_Template__c`|`Promotion_Finding_Date__c`|
|`Order_Template__c`|`Special_Order__c`|
|`Order_Template__c`|`Promotion_Finding__c`|
|`Order_Template__c`|`Transaction_Receiver__c`|
