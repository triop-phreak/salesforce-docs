---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94f0ba200684c326602662eb62b1e26703457243d316300de62af860d097fc00
title: Interfaces Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_interfaces_reference_652256.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_interfaces_reference_652256.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e3006ee2a860b7cb65af815404112b2b606bee8ef2cb891e01d2576a33fff7b
description: Interface descriptions include the type, signature, default implementation, methods, input parameters, output parameters, and other information.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Interfaces Reference

Interface descriptions include the type, signature, default implementation, methods, input parameters, output parameters, and other information.

- **[ABOAssetInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_aboassetinterface_652259.htm&release=264.0.0&type=5)**  
    Line item objects include the AssetReferenceId\_\_c field. For new orders, the AssetReferenceId\_\_c field is initialized to be the order ID. The field is copied from the asset when the order is created. The ABOAssetInterface implementation determines whether to create a new asset or update an existing asset based on the value of the AssetReferenceId\_\_c field.
- **[AccountContextInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_accountcontextinterface_652337.htm&release=264.0.0&type=5)**  
    Handles evaluation of an account context map by merging all the individual context keys.
- **[AddPricebookEntryInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_addpricebookentryinterface_652384.htm&release=264.0.0&type=5)**  
    AddPricebookEntryInterface prevents an error from occurring when a child product, which has already been added as part of a parent product, does not have a price book entry. It is used especially for bundled child products.
- **[ApprovalProcessInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_approvalprocessinterface_652440.htm&release=264.0.0&type=5)**  
    Handles the submission of one or more cart-added discount records for approval.
- **[ApprovalStatusInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_approvalstatusinterface_652515.htm&release=264.0.0&type=5)**  
    Sets the initial value of the ApprovalStatus field for discount records in the cart.
- **[AssetFilterInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_assetfilterinterface_652570.htm&release=264.0.0&type=5)**  
    The AssetFilterInterface provides a way to filter assets. Assets can be filtered based on billing assets, service assets, no contract assets, and more.
- **[AssetsContextInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_assetscontextinterface_652638.htm&release=264.0.0&type=5)**  
    Handles evaluation of an asset context map by merging all the individual context keys.
- **[BundleContextInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_bundlecontextinterface_652685.htm&release=264.0.0&type=5)**  
    Provides an optimized Map<String, Object> or List<Object> derived from the input.
- **[CacheableFDOInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_cacheablefdointerface_652754.htm&release=264.0.0&type=5)**  
    Create and cache baskets that are created during MACD of assets based on the GroupContext. The next time MACD occurs with the same contextShape, it can be fetched from the cached object to reduce processing time.
- **[CalculateUnitPriceInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_calculateunitpriceinterface_652793.htm&release=264.0.0&type=5)**  
    Populates the Unit Price field in the Opportunity line item object.
- **[CartContextInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_cartcontextinterface_652854.htm&release=264.0.0&type=5)**  
    Takes List<Strings> as input and converts it to an optimized List<Object> for generating a cart context key.
- **[CatalogsOpenInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_catalogsopeninterface_652904.htm&release=264.0.0&type=5)**  
    The CatalogsOpenInterface gets the children catalog IDs of a given parent catalog ID. You may want to modify the set of child catalogs that is returned, such as filtering out catalogs with zero products, or filtering based on other variables.
- **[CloneFieldListInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_clonefieldlistinterface_652957.htm&release=264.0.0&type=5)**  
    Generate the field list necessary to clone an object.
- **[ConfigurePriceQuoteControllerInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_configurepricequotecontrollerinterface_653027.htm&release=264.0.0&type=5)**  
    Create objects at run time depending on the parentItem type. It creates quotes, orders, or assets and also syncs a quote to an opportunity. Any future syncing operations between opportunity, quote, order, and asset must be done by implementing the ConfigurePriceQuoteControllerInterface.
- **[ContextDimensionMapperInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_contextdimensionmapperinterface_653117.htm&release=264.0.0&type=5)**  
    Bridges service between Cart-Based and Digital Commerce context rules. Supports multiple scope evaluation for context rules.
- **[ContextEligibilityBatchJobRecord](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_contexteligibilitybatchjobrecord_653197.htm&release=264.0.0&type=5)**  
    Runs the EcomDataProfileGenerator and RuleSetCombinationGenerator batch jobs and populates the cache with the results: eligible offers for individual context combinations.
- **[ContextInputParserInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_contextinputparserinterface_653253.htm&release=264.0.0&type=5)**  
    Acts as a bridge between a context parser (which usually generates a context map) and a context key generator. Depending on the object type, this interface invokes the AccountContextInterfaceAccountContextInterface, AssetsContextInterfaceAssetsContextInterface, ContractContextInterfaceContractContextInterface, GroupContextInterfaceGroupContextInterface, or UserContextInterfaceUserContextInterface to parse context information for the object.
- **[ContractContextInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_contractcontextinterface_653311.htm&release=264.0.0&type=5)**  
    Handles evaluation of a contract context map by merging all the individual context keys.
- **[CPQCartCheckoutMessages Interface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_cpqcartcheckoutmessages_interface_653358.htm&release=264.0.0&type=5)**  
    Allows you to customize the checkout experience by providing a way to override the various checkout-related flags and messages.
- **[DataProfileBatchJobRecord](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_dataprofilebatchjobrecord_653414.htm&release=264.0.0&type=5)**  
    Generates Products, Promotions, and PCIMap data for existing products related to each catalog.
- **[DiscountActivation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_discountactivation_653467.htm&release=264.0.0&type=5)**  
    Activates cart-added discounts on checkout, activation of a frame contract, or both. Changes the value of the discount’s Status\_\_c field to Activated.
- **[DocuSignRecipientTranslator](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_docusignrecipienttranslator_653522.htm&release=264.0.0&type=5)**  
    This interface enables you to override the default email translator to translate the email subject and message to a specified locale.
- **[EligibilityContextInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_eligibilitycontextinterface_653573.htm&release=264.0.0&type=5)**  
    Returns an optimized Map<String, Object>, which will help the context framework to generate a key.
- **[GetConditionalTemplateSectionsInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getconditionaltemplatesectionsinterface_653619.htm&release=264.0.0&type=5)**  
    Contract template sections can have conditions or products associated with them. When applying a template to a contract document, the system can dynamically get those sections using the GetConditionalTemplateSectionsInterface.
- **[GetContractSignatureRequiredInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getcontractsignaturerequiredinterface_653691.htm&release=264.0.0&type=5)**  
    If a quote has contracts associated with it, the GetContractSignatureRequiredInterface determines if an order can be created or if contracts must be signed first.
- **[GetContractTemplateNameInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getcontracttemplatenameinterface_653755.htm&release=264.0.0&type=5)**  
    Get the template name to apply to the first version of the contract document. The template must have an active version to use.
- **[GetContractTermInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getcontractterminterface_653825.htm&release=264.0.0&type=5)**  
    When a contract is created and the contract term is not specified, the GetContractTermInterface can dynamically assign the contract term.
- **[GetDocTemplateNameInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getdoctemplatenameinterface_653888.htm&release=264.0.0&type=5)**  
    Get the template name for opportunity, order, or quote PDF file generation. The template must have an active version to use.
- **[GetDocumentTemplateListInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getdocumenttemplatelistinterface_653955.htm&release=264.0.0&type=5)**  
    Enable a user to choose a template to attach to a contract document in the run time user interface. The template list varies based on the interface implementation.
- **[GetFrameContractQueryWhereClauseInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getframecontractquerywhereclauseinterface_654010.htm&release=264.0.0&type=5)**  
    Use a query WHERE clause to find applicable frame contracts to apply to opportunities, orders, and quotes.
- **[GetItemsListInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getitemslistinterface_654076.htm&release=264.0.0&type=5)**  
    When a contract is created for an opportunity, order, or quote, the GetItemsListInterface selectively copies the opportunity, order, or quote line items to the contract line items.
- **[GetOfferDetailsBatchJobRecord](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getofferdetailsbatchjobrecord_654149.htm&release=264.0.0&type=5)**  
    Populates the cache with the details of individual offers (both products and promotions).
- **[GetOffersBatchJobRecord](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getoffersbatchjobrecord_654204.htm&release=264.0.0&type=5)**  
    Populates the cache with the list of offers for individual context combinations.
- **[GetOffersHierarchyBatchJobRecord](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getoffershierarchybatchjobrecord_654258.htm&release=264.0.0&type=5)**  
    Populates the cache with the hierarchy of bundles. This data is used in the GetOfferDetails Job.
- **[GetPricesBatchJobRecord](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getpricesbatchjobrecord_654313.htm&release=264.0.0&type=5)**  
    Populates the cache with the prices of products.
- **[GetProductListInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getproductlistinterface_654384.htm&release=264.0.0&type=5)**  
    Get the list of products to choose as conditions for contract template sections.
- **[GetRelatedOffersBatchJobRecord](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getrelatedoffersbatchjobrecord_654433.htm&release=264.0.0&type=5)**  
    Populates the cache with the parent offers for individual offers.
- **[GetUpdateContractListInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getupdatecontractlistinterface_654487.htm&release=264.0.0&type=5)**  
    When an opportunity, order, or quote is updated by adding or removing line items, contracts can be updated by clicking the **Update Contract** button. The GetUpdateContractListInterface gets the list of contracts to be updated.
- **[GroupContextInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_groupcontextinterface_654549.htm&release=264.0.0&type=5)**  
    Handles evaluation of a group context map by merging all the individual context keys.
- **[IAutoTask](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_iautotask_654596.htm&release=264.0.0&type=5)**  
    The IAutoTask interface is an interface for the Apex implementation of an Order Management auto task, an Order Management calculation.
- **[IDeferredUpdater](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_ideferredupdater_654638.htm&release=264.0.0&type=5)**  
    Allow system interface Apex classes to get notified when it is safe to perform data a DML manipulation. Any system interface that makes changes to the database should implement IDeferredUpdater.
- **[InterfaceApplicationScreening](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_interfaceapplicationscreening_654678.htm&release=264.0.0&type=5)**  
    Screen applications in Vlocity Government.
- **[InterfaceRuleValidator](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_interfacerulevalidator_654722.htm&release=264.0.0&type=5)**  
    Validate rules in Vlocity Government.
- **[IsContractDocumentEditableInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_iscontractdocumenteditableinterface_654766.htm&release=264.0.0&type=5)**  
    Determine whether a contract document can be changed.
- **[ISystemBatchInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_isystembatchinterface_654826.htm&release=264.0.0&type=5)**  
    ISystemBatchInterface is another version of an interface for Apex implementations between Order Management and external systems. It uses a batch mechanism instead of individual requests like ISystemInterface.
- **[ISystemInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_isysteminterface_654885.htm&release=264.0.0&type=5)**  
    ISystemInterface is an interface for Apex implementations between Order Management and external systems.
- **[LoadConfiguration Interface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_loadconfiguration_interface_654965.htm&release=264.0.0&type=5)**  
    Loads the configuration for VersionAwareCatalogService, defined in Version Aware Object Relationship metadata (VersionAwareObjectRelationship\_\_mdt).
- **[MarginRangeLoader](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_marginrangeloader_655012.htm&release=264.0.0&type=5)**  
    Load margin range data from a calculation procedure and return the data in an output map. You can pass the calculation procedure name through a pricing plan step parameter:
- **[MarginValidation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_marginvalidation_655074.htm&release=264.0.0&type=5)**  
    Validates OneTimeMargin\_\_c and RecurringMargin\_\_c data and puts any error message in the CpqPricingMessage\_\_c field.
- **[MSApplyToGroupInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_msapplytogroupinterface_655160.htm&release=264.0.0&type=5)**  
    Provides a way to customize the experience of the multi-site ApplyToGroup process.
- **[MSMemberObjectSelector Interface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_msmemberobjectselector_interface_655215.htm&release=264.0.0&type=5)**  
    Supports writing custom query logic for different member types that are configured in the MultiSite Group Management UI. The default implementation reads the field values configured in CPQ Group Member Type records and uses that to query for member records.
- **[MultiSiteOrderUtilities](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_multisiteorderutilities_655264.htm&release=264.0.0&type=5)**  
    Enable multi-site ordering. Using multi-site ordering, one order can include multiple shipping sites.
- **[ObjectCopierInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_objectcopierinterface_655377.htm&release=264.0.0&type=5)**  
    Initiate creating or updating the header record and its child items in the quote process.
- **[OdinAPIHandler](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_odinapihandler_655461.htm&release=264.0.0&type=5)**  
    The OdinAPIHandler interface calls the OdinStandardAPIHandler implementation and specifies the behavior of the following Cart-Based APIs:
- **[OdinAttributeFormatter Interface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_odinattributeformatter_interface_655562.htm&release=264.0.0&type=5)**  
    Formats an input attribute value and returns the formatted value in an output map.
- **[OdinNotifFldFormat Interface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_odinnotiffldformat_interface_655609.htm&release=264.0.0&type=5)**  
    Formats the field values passed in the notification map from Vlocity Order Management with updateMethod specified as directfieldupdate.
- **[OpportunityContractFlagRollupInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_opportunitycontractflagrollupinterface_655658.htm&release=264.0.0&type=5)**  
    Determine when to flag the Opportunity as contract-required. If there is no implementation for this interface, the Opportunity is not flagged.
- **[OpptyScheduleInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_opptyscheduleinterface_655712.htm&release=264.0.0&type=5)**  
    Calculate and populate all schedule rows for the line items in an opportunity—the Opportunity Line Item Schedule objects.
- **[OrderContractFlagRollupInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_ordercontractflagrollupinterface_655764.htm&release=264.0.0&type=5)**  
    Determine when to flag an Order as contract-required. If there is no implementation for this interface, the Order is not flagged.
- **[PremisesInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_premisesinterface_655818.htm&release=264.0.0&type=5)**  
    Return a list of premises for an account.
- **[PricingElementServiceImplementationH](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_pricingelementserviceimplementationh_655870.htm&release=264.0.0&type=5)**  
    PricingElementServiceImplementationH is an event hook interface that enables pre- and post-invoke interception of PricingElementServiceImplementation methods.
- **[PricingInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_pricinginterface_655931.htm&release=264.0.0&type=5)**  
    The PricingInterface prices products for an opportunity, order, or quote. The pricing process ranges from simple to complex, depending on customer requirements.
- **[PricingSelectorInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_pricingselectorinterface_655993.htm&release=264.0.0&type=5)**  
    Queries for associated Opportunity, Quote, Order, or Account Pricing records related to the cart line items or asset records. These records adjust the base price based on effectivity dates during pricing or repricing.
- **[ProdCatalogInfoOpenInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_prodcataloginfoopeninterface_656074.htm&release=264.0.0&type=5)**  
    Get the catalog information for a product, in JSON format.
- **[ProductAvailabilityInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_productavailabilityinterface_656135.htm&release=264.0.0&type=5)**  
    The ProductAvailabilityInterface returns a filtered list of available products, usually based on the geographical address for an account.
- **[ProductAvailabilityOpenInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_productavailabilityopeninterface_656232.htm&release=264.0.0&type=5)**  
    The ProductAvailabilityOpenInterface displays product availability messages in the UI.
- **[ProductDefinitionInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_productdefinitioninterface_656358.htm&release=264.0.0&type=5)**  
    Updates, deletes, and adds line items in an Opportunity, Order, or Quote.
- **[ProductEligibilityInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_producteligibilityinterface_656504.htm&release=264.0.0&type=5)**  
    The ProductEligibilityInterface returns a filtered list of eligible products based on eligibility rules, which are usually based on account characteristics.
- **[ProductEligibilityOpenInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_producteligibilityopeninterface_656601.htm&release=264.0.0&type=5)**  
    The ProductEligibilityOpenInterface returns the items in the product list with a qualification flag and a message for each disqualified item. The interface accepts the header object and a list of price book entries and returns a list of item wrappers.
- **[ProductValidationInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_productvalidationinterface_656713.htm&release=264.0.0&type=5)**  
    The ProductValidationInterface implements compatibility rules, also known as configuration rules or validation rules. Compatibility rules specify the relationships between products. For example, one product could require, recommend, or exclude another product. The ProductValidationInterface validates the compatibility of the products in an opportunity, order, or quote. For more information about compatibility rules, see Compatibility RulesCompatibility Rules.
- **[QueuedOrderSelector](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_queuedorderselector_656773.htm&release=264.0.0&type=5)**  
    This interface is used in the Submit Order batch job. The implementation returns a list of orders. The returned order list is processed by batch jobs.
- **[QuoteContractFlagRollupInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_quotecontractflagrollupinterface_656784.htm&release=264.0.0&type=5)**  
    Determine when to flag a Quote as contract-required. If there is no implementation for this interface, the Quote is not flagged.
- **[RenewContractBatchJobProcessInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_renewcontractbatchjobprocessinterface_656838.htm&release=264.0.0&type=5)**  
    RenewContractBatchJobProcessInterface processes the list of contracts that are ready for renewal.
- **[RenewContractBatchJobQueryInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_renewcontractbatchjobqueryinterface_656886.htm&release=264.0.0&type=5)**  
    Returns the query that gets a list of contracts that are ready for renewal.
- **[RepricingInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_repricinginterface_656931.htm&release=264.0.0&type=5)**  
    This service can reprice several object types related to Orders, Quotes, and Opportunities.
- **[ResolveRefDate Interface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_resolverefdate_interface_657007.htm&release=264.0.0&type=5)**  
    Fetches the reference date at runtime with respect to a specified order, opportunity, quote, or line item. The reference date determines the correct version of products to be referenced from the cart.
- **[RESTCPQInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_restcpqinterface_657059.htm&release=264.0.0&type=5)**  
    The RESTCPQInterface builds the command structure from the Representational State Transfer (REST) request, which is in JavaScript Object Notation (JSON) format.
- **[RuleSetCombinationBatchJobRecord](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_rulesetcombinationbatchjobrecord_657153.htm&release=264.0.0&type=5)**  
    This Interface generates RuleSet context combinations. The batch size is one or more and depends on the average number of rules in each rule set.
- **[SendSubmitToOM](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_sendsubmittoom_657208.htm&release=264.0.0&type=5)**  
    SendSubmitToOM is a Vlocity open interface that is required to send Submit requests to the order management system using an invokeMethod() call and the sendRequest method.
- **[SplitProductInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_splitproductinterface_657236.htm&release=264.0.0&type=5)**  
    SplitProductInterface enables customers to split one line item into multiple lines. When a line item—either a single line item or a bundle—has a quantity greater than one, you can clone the line item into multiple individual lines to customize them.
- **[TimePolicyInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_timepolicyinterface_657332.htm&release=264.0.0&type=5)**  
    The TimePolicyInterface calculates the start and end dates for certain records based on the context and given input.
- **[TransactionContextInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_transactioncontextinterface_657482.htm&release=264.0.0&type=5)**  
    Exposes Digital Commerce API transaction data so users can reuse existing objects in the current transaction.
- **[UOWSupportedInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_uowsupportedinterface_657528.htm&release=264.0.0&type=5)**  
    UOWSupportedInterface supports custom validation and pricing implementations by handling certain Data Manipulation Language (DML) transactions related to sObjects when the UOWMode configuration setting is set to true. It indicates that the custom validation and pricing implementations are compatible with UOWMode.
- **[UserContextInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_usercontextinterface_657571.htm&release=264.0.0&type=5)**  
    Handles evaluation of a user context map by merging all the individual context keys.
- **[ValidateAddressInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_validateaddressinterface_657618.htm&release=264.0.0&type=5)**  
    Validates street addresses.
- **[VlocityOpenInterface](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_vlocityopeninterface_657706.htm&release=264.0.0&type=5)**  
    The VlocityOpenInterface is a general-purpose interface class upon which you can create implementations across application domains, including pricing, merge, and so on. Using the VlocityOpenInterface, all implementation and method names are data-driven. You can add new delegates without breaking interfaces or requiring upgrades. You can delegate reuse and extend the interface.
- **[VlocityOpenInterface2](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_vlocityopeninterface2_657967.htm&release=264.0.0&type=5)**  
    VlocityOpenInterface2 supports normal remote calls and remote calls that use the Continuation object. It differs slightly due to the return time of the invokeMethod on an object. In VlocityOpenInterface, the invokeMethod returns a Boolean. In VlocityOpenInterface2, the invokeMethod returns an object.