---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 217e58481975e9c74fd291346f89d8ca219cc4aa370d803d995e8ac32d6a4bcc
title: Implementations Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_implementations_reference_658161.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_implementations_reference_658161.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb7175c4e47433cfd82fe861387b80c6a4522fbef4ce4f01855e3d535c7b2cd1
description: Implementations are Apex classes that implement interfaces. Implementation descriptions include the implemented interface, other implementations of the same interface, and often sample code. Some implementation descriptions include the type, signature, methods, input parameters, and output parameters. For implementation descriptions that don't, see the interface descriptions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Implementations Reference

Implementations are Apex classes that implement interfaces. Implementation descriptions include the implemented interface, other implementations of the same interface, and often sample code. Some implementation descriptions include the type, signature, methods, input parameters, and output parameters. For implementation descriptions that don't, see the interface descriptions.

- **[AccountContextParser](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_accountcontextparser_658164.htm&release=264.0.0&type=5)**  
    Handles evaluation of an account context map by merging all the individual context keys.
- **[AccountTypeProductEligibilityImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_accounttypeproducteligibilityimplementation_658172.htm&release=264.0.0&type=5)**  
    AccountTypeProductEligibilityImplementation looks up the Account service-level agreement (SLA) and record type associated with an opportunity, order, or quote and checks them against the **Product Eligibility** related list. Eligibility rules are defined as exceptions—they are exclusions instead of inclusions.
- **[AddressValidatorImpl](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_addressvalidatorimpl_658197.htm&release=264.0.0&type=5)**  
    Returns a list of counties when a list of addresses are provided. The Validate method calls to SmartyStreets to validate whether the address passed in is valid and if it is valid, return the county to which this address belongs.
- **[ApplicationScreeningBaseImpl](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_applicationscreeningbaseimpl_658208.htm&release=264.0.0&type=5)**  
    Calls validation on an application and populates the screening result and summary on the Application object.
- **[AssetsContextParser](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_assetscontextparser_658218.htm&release=264.0.0&type=5)**  
    Handles evaluation of an asset context map by merging all the individual context keys.
- **[AvailabilityFlowOpenImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_availabilityflowopenimplementation_658226.htm&release=264.0.0&type=5)**  
    The AvailabilityFlowOpenImplementation uses the Availability Rules flow to evaluate defined availability rules. The method getAllAvailabilityProducts returns all products with the reasons for availability or unavailability. The AvailabilityFlowOpenImplementation and availability rules flow are included in the unmanaged package.
- **[AvailabilityRulesFlowImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_availabilityrulesflowimplementation_658270.htm&release=264.0.0&type=5)**  
    The AvailabilityRulesFlowImplementation runs the active availability rules that are defined in the Availability Rules flow. The AvailabilityRulesFlowImplementation and the Availability Rules flow are included in the unmanaged package.
- **[CacheableFDOImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_cacheablefdoimplementation_658315.htm&release=264.0.0&type=5)**  
    Create and cache baskets during an asset-to-basket operation for use with Digital Commerce (Cacheable) APIs. CacheableFDOImplementation implements CacheableFDOInterface, which implements VlocityOpenInterface.
- **[CalculateUnitPriceImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_calculateunitpriceimplementation_658363.htm&release=264.0.0&type=5)**  
    The CalculateUnitPriceImplementation calculates and updates the unit price for a set of line items based on the number of contracted months, which is passed in (NumberOfContractedMonths). The unit price (UnitPrice) drives the rollup to the opportunity amount (Opportunity.Amount), which drives the forecast amount, especially for customizable forecasts.
- **[CardCanvasController](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_cardcanvascontroller_658381.htm&release=264.0.0&type=5)**  
    The CardCanvasController implementation provides the Vlocity Cards framework and applications leveraging it with all of the methods required to perform any necessary operations within the Vlocity application.
- **[ContextDimensionMapper](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_contextdimensionmapper_658395.htm&release=264.0.0&type=5)**  
    Bridges service between Cart-Based and Digital Commerce context rules. Supports multiple scope evaluation for context rules.
- **[ContextEligibilityBatchJobRecord](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_contexteligibilitybatchjobrecord_658403.htm&release=264.0.0&type=5)**  
    Runs the EcomDataProfileGenerator and RuleSetCombinationGenerator batch jobs and populates the cache with the results: eligible offers for individual context combinations.
- **[ContextInputParser](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_contextinputparser_658413.htm&release=264.0.0&type=5)**  
    Acts as a bridge between a context parser (which usually generates a context map) and a context key generator. Using this interface, users can write hook extensions for context parsers.
- **[ContractContextParser](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_contractcontextparser_658421.htm&release=264.0.0&type=5)**  
    Handles evaluation of a contract context map by merging all the individual context keys.
- **[CPQCartCheckoutMessagesImpl Class](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_cpqcartcheckoutmessagesimpl_class_658429.htm&release=264.0.0&type=5)**  
    Allows you to customize the checkout experience by providing a way to override the various checkout-related flags and messages.
- **[CPQCartCheckoutMessagesImpl:canCheckOutMessages Method](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_cpqcartcheckoutmessagesimpl_cancheckoutmessages_method_658476.htm&release=264.0.0&type=5)**  
    Allows you to customize the checkout experience by providing a way to override the various checkout-related flags and messages. This method returns the list of messages along with the Boolean value for each message.
- **[CPQSubmitFlowImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_cpqsubmitflowimplementation_658560.htm&release=264.0.0&type=5)**  
    CPQSubmitFlowImplementation creates a quote, order, or asset based on the input object ID and action. CPQSubmitFlow executes a CPQSubmit action, which relies on the implementation defined for the ObjectCopierInterfaceObjectCopierInterface to copy and create the new objects.
- **[CreateAsset](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_createasset_658615.htm&release=264.0.0&type=5)**  
    CreateAsset is a virtual class that creates an order with the listed account ID.
- **[CreateOrder](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_createorder_658642.htm&release=264.0.0&type=5)**  
    CreateOrder is a virtual class that creates orders and order line items from the associated quotes and quote line items. The new order is associated with the account ID in the associated quote.
- **[CreateQuote](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_createquote_658662.htm&release=264.0.0&type=5)**  
    CreateQuote is a virtual class that creates quotes and quote line items from the associated opportunity and opportunity line items.
- **[CtxRulesPriceElementsOpenImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_ctxrulespriceelementsopenimplementation_658682.htm&release=264.0.0&type=5)**  
    The CtxRulesPriceElementsOpenImplementation gets the qualified pricing elements based on the current context and the rule sets defined for a set of pricing elements.
- **[CtxRulesPriceListsOpenImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_ctxrulespricelistsopenimplementation_658693.htm&release=264.0.0&type=5)**  
    The CtxRulesPriceListsOpenImplementation get the qualified price lists based on the current context and the rule sets defined for a set of price lists.
- **[CtxRulesProductsOpenImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_ctxrulesproductsopenimplementation_658704.htm&release=264.0.0&type=5)**  
    Gets the qualified products based on the current context and the rule sets defined for a set of products.
- **[CtxRulesPromotionsOpenImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_ctxrulespromotionsopenimplementation_658715.htm&release=264.0.0&type=5)**  
    Gets the qualified promotions based on the current context and the rule sets defined for a set of promotions.
- **[CustomPricingPlanStepImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_custompricingplanstepimplementation_658725.htm&release=264.0.0&type=5)**  
    Given a set of line items and attributes, use the pricing matrix to determine their prices. Called using VlocityOpenInterface.
- **[DataProfileBatchJobRecord](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_dataprofilebatchjobrecord_658769.htm&release=264.0.0&type=5)**  
    Generates Products, Promotions, and PCIMap data for existing products related to each catalog.
- **[DefaultABOAssetImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultaboassetimplementation_658777.htm&release=264.0.0&type=5)**  
    Updates an existing asset based on AssetReferenceId\_\_c.
- **[DefaultAddPricebookEntryImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultaddpricebookentryimplementation_658789.htm&release=264.0.0&type=5)**  
    Adds necessary price book entry values when they are null for the product. It is used especially for bundled children.
- **[DefaultApprovalProcessImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultapprovalprocessimplementation_658800.htm&release=264.0.0&type=5)**  
    Submits one or more discount records for approval through Salesforce's approval process. If a record’s submission to the approval process fails, the record is auto-approved, which sets the ApprovalStatus to Approved. If the approval is successful, the ApprovalStatus is set to Pending.
- **[DefaultApprovalStatusImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultapprovalstatusimplementation_658810.htm&release=264.0.0&type=5)**  
    If the Cart Level Discount Approval Required CPQ configuration settingCPQ Configuration Settings Reference is set to true, new or edited discount records have an ApprovalStatus value of Not Submitted. Discount records must be submitted to the approval process.
- **[DefaultAssetFilterImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultassetfilterimplementation_658827.htm&release=264.0.0&type=5)**  
    Provides filters for assets retrieved for an account.
- **[DefaultAvailabilityOpenImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultavailabilityopenimplementation_658851.htm&release=264.0.0&type=5)**  
    The DefaultAvailabilityOpenImplementation provides availability in a loosely typed interface. The DefaultAvailabilityOpenImplementation is nonoperative; it returns the input as output without modification. This default implementation returns the list of Price Book Entry values that was passed in the inputMap. Each output entry is enclosed in an ItemWrapper object using the itemWrapperList parameter outputMap. Availability messages are not associated with the items because availability rulesAvailability and Eligibility Rules are not evaluated.
- **[DefaultBundleContextImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultbundlecontextimplementation_658889.htm&release=264.0.0&type=5)**  
    Converts each product, promotion, or offer within a given bundle into optimized hash keys and returns a list of hash keys for the entire bundle.
- **[DefaultCalculateUnitPriceImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultcalculateunitpriceimplementation_658899.htm&release=264.0.0&type=5)**  
    The DefaultCalculateUnitPriceImplementation is nonoperative; it returns input as output without modification.
- **[DefaultCartContextImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultcartcontextimplementation_658912.htm&release=264.0.0&type=5)**  
    Returns the input as output without modification (nonoperative) to provide cart context in a loosely typed interface.
- **[DefaultCatalogsOpenImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultcatalogsopenimplementation_658923.htm&release=264.0.0&type=5)**  
    DefaultCatalogsOpenImplementation currently has one method—getChildCatalogIds—that gets all the child catalog IDs of a parent catalog ID. This default implementation gets all child catalogs that have a Catalogrelatonship\_\_c with the given parent catalog. You may want to modify the set of child catalogs that is returned, such as filtering out catalogs with zero products, or filtering based on other variables.
- **[DefaultCloneFieldListImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultclonefieldlistimplementation_658936.htm&release=264.0.0&type=5)**  
    Generates the field list that a subsequent clone call uses. It uses getDescribe to get all fields in the object.
- **[DefaultContractRenewalProcess](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultcontractrenewalprocess_658949.htm&release=264.0.0&type=5)**  
    Creates opportunity, order, and quote line items based on the AutoRenewObjectCreation\_\_c configuration.
- **[DefaultContractRenewalQuery](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultcontractrenewalquery_658960.htm&release=264.0.0&type=5)**  
    Gets a list of contracts ready for renewal.
- **[DefaultContractSignatureRequiredImpl](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultcontractsignaturerequiredimpl_658973.htm&release=264.0.0&type=5)**  
    Requires that all contract documents are signed if the template the contract uses requires a signature.
- **[DefaultCPQSubmitFlowImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultcpqsubmitflowimplementation_658984.htm&release=264.0.0&type=5)**  
    DefaultCPQSubmitFlowImplementation is nonoperative. It does not invoke the CPQ Flow. It provides a code example.
- **[DefaultDiscountActivationImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultdiscountactivationimplementation_659021.htm&release=264.0.0&type=5)**  
    Activates cart-added discounts on checkout, activation of a Frame Contract, or both. Changes the value of the discount’s Status\_\_c field to Activated.
- **[DefaultEffectiveAssetImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaulteffectiveassetimplementation_659032.htm&release=264.0.0&type=5)**  
    Provides a way to filter disconnected assets based on any field to indicate the disconnected assets and the disconnected dates.
- **[DefaultEligibilityContextImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaulteligibilitycontextimplementation_659042.htm&release=264.0.0&type=5)**  
    Returns the input as output without modification (nonoperative) to provide context eligibility in a loosely typed interface.
- **[DefaultEligibilityOpenImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaulteligibilityopenimplementation_659053.htm&release=264.0.0&type=5)**  
    Provides product eligibility in a loosely typed interface.
- **[DefaultGetConditionalTemplateSections](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultgetconditionaltemplatesections_659082.htm&release=264.0.0&type=5)**  
    Pulls conditional sections based on the products in contract line items and pulls in all non-conditional sections.
- **[DefaultGetContractTemplateNameImpl](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultgetcontracttemplatenameimpl_659093.htm&release=264.0.0&type=5)**  
    Checks if the Contract Type AutoGenerateDocOnContractCreation option is true. If AutoGenerateDocOnContractCreation is true, the implementation gets the DefaultTemplateName from the contract type to use. The template must have an active version to use.
- **[DefaultGetContractTermImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultgetcontracttermimplementation_659104.htm&release=264.0.0&type=5)**  
    The DefaultGetContractTermImplementation does not assign any contract terms.
- **[DefaultGetDocTemplateNameImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultgetdoctemplatenameimplementation_659116.htm&release=264.0.0&type=5)**  
    Reads the PDF Template Name custom setting to get the template name for the opportunity, order, or quote PDF generation.
- **[DefaultGetFrameContractWhereClause](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultgetframecontractwhereclause_659127.htm&release=264.0.0&type=5)**  
    Gets the list of contracts for a specified date range and Account.
- **[DefaultGetItemsImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultgetitemsimplementation_659140.htm&release=264.0.0&type=5)**  
    When a contract is created for an opportunity, order, or quote, the line items are copied to contract line items. The DefaultGetItemsImplmplementation copies all opportunity, order, or quote line items to contract line items.
- **[DefaultGetPriceAdjDetailsImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultgetpriceadjdetailsimplementation_659156.htm&release=264.0.0&type=5)**  
    The DefaultGetPriceAdjDetailsImplementation provides a way to get all the price adjustments applied on any line item. It also provides a way to get these details through various filters, such as line item type, adjustment type, status of promotion, monthly recurring charge for a specific period, and so on.
- **[DefaultGetProductListImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultgetproductlistimplementation_659178.htm&release=264.0.0&type=5)**  
    The DefaultGetProductListImplementation gets up to 10,000 products to choose as conditions for template sections.
- **[DefaultGetTemplateListImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultgettemplatelistimplementation_659190.htm&release=264.0.0&type=5)**  
    Gets a list of templates including active document templates that are applicable to a contract.
- **[DefaultGetUpdateContractListImpl](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultgetupdatecontractlistimpl_659201.htm&release=264.0.0&type=5)**  
    Gets a list of contracts in draft status that are not customized.
- **[DefaultIsContractDocumentEditableImpl](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultiscontractdocumenteditableimpl_659212.htm&release=264.0.0&type=5)**  
    Change contracts if the contract status is draft and the contract document status is active. Users can switch the template, remove the template, and customize the document.
- **[DefaultMarginRangeLoaderImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultmarginrangeloaderimplementation_659223.htm&release=264.0.0&type=5)**  
    Default implementation for loading margin range data from a calculation procedure and returning the data in an output map.
- **[DefaultMarginValidationImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultmarginvalidationimplementation_659234.htm&release=264.0.0&type=5)**  
    Default implementation for loading margin range data from a calculation procedure and returning the data in an output map.
- **[DefaultMSApplyToGroupImpl Class](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultmsapplytogroupimpl_class_659245.htm&release=264.0.0&type=5)**  
    Provides a way to customize the experience of the multi-site ApplyToGroup process.
- **[MSApplyToGroupInterface:shouldCopyDiscounts Method](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_msapplytogroupinterface_shouldcopydiscounts_method_659287.htm&release=264.0.0&type=5)**  
    Determines whether a discount should be copied for each member of a group.
- **[MSApplyToGroupInterface:shouldRegenerateRefNums Method](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_msapplytogroupinterface_shouldregeneraterefnums_method_659370.htm&release=264.0.0&type=5)**  
    Determines whether a discount reference number should be regenerated or copied over.
- **[DefaultObjectCopierImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultobjectcopierimplementation_659453.htm&release=264.0.0&type=5)**  
    Copies over objects and their children. The input is a parentItemId and an action that must be taken on the parentItemId. It returns an ObjectCopier object that has the `newObjectId` and the copy status.
- **[DefaultOdinAttributeFormatterImpl Class](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultodinattributeformatterimpl_class_659470.htm&release=264.0.0&type=5)**  
    Formats an input attribute value and returns the formatted value in an output map.
- **[DefaultOdinFormatterImpl:getFormattedAttributeValue Method](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultodinformatterimpl_getformattedattributevalue_method_659510.htm&release=264.0.0&type=5)**  
    Formats an input attribute value and returns the formatted value in an output map.
- **[DefaultOdinNotifFldFormatImplementation Class](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultodinnotiffldformatimplementation_class_659585.htm&release=264.0.0&type=5)**  
    Formats the field values passed in the notification map from Vlocity Order Management with updateMethod specified as directfieldupdate.
- **[DefaultOdinNotifFldFormatImplementation:getFormattedFieldValue Method](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultodinnotiffldformatimplementation_getformattedfieldvalue_method_659625.htm&release=264.0.0&type=5)**  
    Gets the formatted value of the field in the required data type.
- **[DefaultOpptyScheduleImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultopptyscheduleimplementation_659700.htm&release=264.0.0&type=5)**  
    Creates the number of rows specified in the Opportunity.NumberOfContractedMonths. The value in the first month is the one time total for the line item plus the monthly recurring total. For subsequent months, the value is the monthly recurring total.
- **[DefaultPremisesImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultpremisesimplementation_659712.htm&release=264.0.0&type=5)**  
    Return a list of premises. The default record limit is 1,000.
- **[DefaultPricebookDefaultImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultpricebookdefaultimplementation_659723.htm&release=264.0.0&type=5)**  
    Defines a default price book ID.
- **[DefaultPricingImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultpricingimplementation_659764.htm&release=264.0.0&type=5)**  
    Prices the line items in the object (Opportunity, Quote, or Order).
- **[DefaultPricingPlanImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultpricingplanimplementation_659880.htm&release=264.0.0&type=5)**  
    Implements the pricing steps in the default pricing plan. The following sequence of steps is executed by this default implementation.
- **[DefaultProdCatalogInfoOpenImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultprodcataloginfoopenimplementation_659973.htm&release=264.0.0&type=5)**  
    This default implementation gets the catalog hierarchy JSON data that is stored in the Product2 table in field Product2.CategoryData\_\_c. You can change this to get catalog data from another cache if necessary.
- **[DefaultProductAvailabilityImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultproductavailabilityimplementation_659986.htm&release=264.0.0&type=5)**  
    The DefaultProductAvailabilityImplementation handles product availability by returning different outputs depending on the presence of PriceBookEntry (PBE) records in the input.
- **[DefaultProductContextRulesImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultproductcontextrulesimplementation_660013.htm&release=264.0.0&type=5)**  
    Get the qualified products based on the current context and the rule sets defined for a set of products. This implementation returns the disqualified list as well.
- **[DefaultProductDefinitionImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultproductdefinitionimplementation_660024.htm&release=264.0.0&type=5)**  
    Used for all create, replace, update, and delete actions on each line item for an Opportunity, Order, and Quote.
- **[DefaultProductEligibilityImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultproducteligibilityimplementation_660040.htm&release=264.0.0&type=5)**  
    The DefaultProductEligibilityImplementation handles product eligibility by returning different outputs based on the presence of PriceBookEntry (PBE) records in the input.
- **[DefaultProductValidationImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultproductvalidationimplementation_660063.htm&release=264.0.0&type=5)**  
    The DefaultProductValidationImplementation is nonoperative. It returns the input as output without modification.
- **[DefaultProductValidationServiceImpl](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultproductvalidationserviceimpl_660081.htm&release=264.0.0&type=5)**  
    Validate product attributes.
- **[DefaultPromotionExpirationImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultpromotionexpirationimplementation_660102.htm&release=264.0.0&type=5)**  
    Process expiring promotions for manual opt-in and follow-on promotions. Used by the PromotionExpirationBatch class. The qualifiedPromos parameter is required and must be specified as a list of AccountAppliedPromotion\_\_c objects.
- **[DefaultRepricingImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultrepricingimplementation_660117.htm&release=264.0.0&type=5)**  
    Default implementation, does not reprice line items.
- **[DefaultResolveRefDateImplementation Class](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultresolverefdateimplementation_class_660125.htm&release=264.0.0&type=5)**  
    Fetches the reference date at runtime with respect to a specified order, opportunity, quote, or line item. The reference date determines the correct version of products to be referenced from the cart.
- **[DefaultResolveRefDateImplementation:getReferenceDate Method](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultresolverefdateimplementation_getreferencedate_method_660168.htm&release=264.0.0&type=5)**  
    Fetches the reference date at runtime with respect to a specified order, opportunity, quote, or line item. The reference date determines the correct version of products to be referenced from the cart.
- **[DefaultRESTCPQInterfaceImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultrestcpqinterfaceimplementation_660344.htm&release=264.0.0&type=5)**  
    The DefaultRESTCPQInterfaceImplementation is nonoperative. It returns the input as output without modification.
- **[DefaultSplitProductImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultsplitproductimplementation_660357.htm&release=264.0.0&type=5)**  
    Split a line item with a quantity greater than one into individual line items. This implementation is necessary to separately configure each instance of the line item.
- **[DefaultTimePolicyImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaulttimepolicyimplementation_660368.htm&release=264.0.0&type=5)**  
    Calculate start and end dates for certain records based on the context and input. For example, when adding a promotion to an order, this implementation calculates and sets the start date and end date for all order applied promotion and order pricing adjustment records according to the Time Policy and Time Plan that were set on the promotion.
- **[DefaultTrxnCtxImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaulttrxnctximplementation_660383.htm&release=264.0.0&type=5)**  
    Expose Digital Commerce API transaction data so users can reuse existing objects in the current transaction.
- **[DefaultValidateAddressImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultvalidateaddressimplementation_660391.htm&release=264.0.0&type=5)**  
    The DefaultValidateAddressImplementation is an empty implementation that returns the value true.
- **[EligibilityFlowOpenImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_eligibilityflowopenimplementation_660404.htm&release=264.0.0&type=5)**  
    The EligibilityFlowOpenImplementation uses the Eligibility Rules flow, which executes defined eligibility rules. The method getAllEligibilityProducts returns all products with the reasons for eligibility or ineligibility. The EligibilityFlowOpenImplementation and the Eligibility Rules flow are included in the unmanaged package.
- **[EligibilityMatrixFlowImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_eligibilitymatrixflowimplementation_660439.htm&release=264.0.0&type=5)**  
    The EligibilityMatrixFlowImplementation calls the Eligibility Matrix flow, which executes defined eligibility rules. The EligibilityMatrixFlowImplementation and the Eligibility Matrix flow are part of the unmanaged package. To use the EligibilityMatrixFlowImplementation, the Eligibility Matrix flow must exist in the org.
- **[EligibilityRulesFlowImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_eligibilityrulesflowimplementation_660487.htm&release=264.0.0&type=5)**  
    Filter products based on eligibility rules. It invokes the Eligibility Rules flow, which has rule actions that invoke eligibility rules. The EligibilityRulesFlowImplementation and the Eligibility Rules flow are included in the unmanaged package. To use the EligibilityRulesFlowImplementation, the Eligibility Rules flow must exist in the org.
- **[EntityFilterSupport](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_entityfiltersupport_660520.htm&release=264.0.0&type=5)**  
    Run a set of Vlocity entity filters against a set of objects.
- **[ExternalUserSelfRegistration](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_externaluserselfregistration_660624.htm&release=264.0.0&type=5)**  
    Facilitates creating a new external user using OmniScript. This implementation calls Site.CreateExternalUser with information passed in. It is then called within OmniScript through a remote action. The user ID, account ID, and contact ID are created and written to the output map. This information can be used in later steps. There are two optional remote options:
- **[FilterAvailabilityImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_filteravailabilityimplementation_660642.htm&release=264.0.0&type=5)**  
    Runs all active availability rules for the header object type. Price book entries are passed to the availability rules that correspond to the header object—Opportunity, Order, or Quote. The availability rules determine whether products are available to the user. For more information about availability rules, see Availability and Eligibility RulesAvailability and Eligibility Rules.
- **[FilterEligibilityImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_filtereligibilityimplementation_660669.htm&release=264.0.0&type=5)**  
    Run all active eligibility rules for the header object type. Price book entries are passed to the eligibility rules that correspond to the header object—Opportunity, Order, or Quote. The eligibility rules determine whether products are displayed to the user. For more information about eligibility rules, see Availability and Eligibility RulesAvailability and Eligibility Rules.
- **[GetNBARecommendations Method](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getnbarecommendations_method_660693.htm&release=264.0.0&type=5)**  
    A method of the IndustryNBA class used to integrate with Einstein Strategies and Next Best Actions. The method returns NBA Recommendations as a flat JSON structure.
- **[GetObjectFromInteraction Class](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getobjectfrominteraction_class_660759.htm&release=264.0.0&type=5)**  
    Get Account and Contact information from the Customer Interaction record and return it as a flat JSON structure.
- **[GetObjectIdFromInteractionObject Method](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getobjectidfrominteractionobject_method_660798.htm&release=264.0.0&type=5)**  
    A method of the GetObjectFromInteraction class that gets Account and Contact information from the Customer Interaction record, the GetObjectIdFromInteractionObject returns the information as a flat JSON structure.
- **[GetOfferDetailsBatchJobRecord](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getofferdetailsbatchjobrecord_660929.htm&release=264.0.0&type=5)**  
    Populate the cache with the details of individual offers (both products and promotions).
- **[GetOffersBatchJobRecord](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getoffersbatchjobrecord_660937.htm&release=264.0.0&type=5)**  
    Populate the cache with the list of offers for individual context combinations.
- **[GetOffersHierarchyBatchJobRecord](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getoffershierarchybatchjobrecord_660945.htm&release=264.0.0&type=5)**  
    Populate the cache with the hierarchy of bundles. This data is used in the GetOfferDetails job.
- **[GetPriceAdjustments](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getpriceadjustments_660954.htm&release=264.0.0&type=5)**  
    Retrieves all price adjustments.
- **[GetPricesBatchJobRecord](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getpricesbatchjobrecord_660990.htm&release=264.0.0&type=5)**  
    Populate the cache with the prices of products.
- **[GetRelatedOffersBatchJobRecord](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getrelatedoffersbatchjobrecord_660998.htm&release=264.0.0&type=5)**  
    Populate the cache with the parent offers for individual offers.
- **[GroupContextParser](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_groupcontextparser_661006.htm&release=264.0.0&type=5)**  
    Handle evaluation of a group context map by merging all the individual context keys.
- **[IndustryNBA Class](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_industrynba_class_661014.htm&release=264.0.0&type=5)**  
    Use to integrate with Einstein Strategies and Next Best Actions.
- **[JSONAttributeSupport](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_jsonattributesupport_661043.htm&release=264.0.0&type=5)**  
    JSONAttributeSupport is a service implementation that enables users to apply multiple types of actions to the attributes JSON string.
- **[JSONAttributeSupport (v2 Schema)](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_jsonattributesupport_v2.htm&release=264.0.0&type=5)**  
    JSONAttributeSupport is a service implementation that enables users to apply multiple types of actions to the attributes JSON string. This page details the implementation if you've enabled the upgraded v2 schema. The upgraded attribute schema provides multiple performance and storage enhancements. For example, the new schema extracts values from the vlocity\_cmt\_\_JSONAttribute\_\_c field into separate fields: Metadata components, default runtime values, and metadata changes.
- **[LocaleProductAvailability](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_localeproductavailability_661689.htm&release=264.0.0&type=5)**  
    Filters line items based on the account postal code and state. When a list of products is passed in, the LocaleProductAvailability implementation checks the postal code and state entries against the Products Not Available related list. Availability rules are defined as exceptions—they are exclusions instead of inclusions.
- **[MemberObjectSelector Class](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_memberobjectselector_class_661715.htm&release=264.0.0&type=5)**  
    Supports writing custom query logic for different member types that are configured in the MultiSite Group Management UI. The default implementation reads the field values configured in CPQ Group Member Type records and uses that to query for member records.
- **[MemberObjectSelector:getMemberObjects Method](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_memberobjectselector_getmemberobjects_method_661755.htm&release=264.0.0&type=5)**  
    Supports the custom grouping of multi-service point members. Gets a list of member objects and the total number of records.
- **[OdinAPIAutoAssetizeHandler](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_odinapiautoassetizehandler_661831.htm&release=264.0.0&type=5)**  
    OdinAPIAutoAssetizeHandler is the default implementation supported by the OdinAPIHandler interface. It will always assetize a submitted order and can be used for CPQ testing.
- **[OdinStandardAPIHandler](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_odinstandardapihandler_661862.htm&release=264.0.0&type=5)**  
    OdinStandardAPIHandler is one of the implementations supported by the OdinAPIHandler interface. It helps to manage the synchronous communication between CPQ and the order management system. It is used in the following Cart-Based APIs:
- **[OmniCPQServiceWrapper](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_omnicpqservicewrapper_661885.htm&release=264.0.0&type=5)**  
    The OmniCPQServiceWrapper implementation is a class for OmniScript that supports named methods used in guided selling. The createOrder method expects an account ID, order ID, or context ID as input. The context ID is either an account ID or an order ID. The other methods work on the order ID in the input.
- **[OmniFDOWrapper](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_omnifdowrapper_662178.htm&release=264.0.0&type=5)**  
    The OmniFDOWrapper implementation implements the change to order, or asset to order, process.
- **[PricingComponentSelector](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_pricingcomponentselector_662240.htm&release=264.0.0&type=5)**  
    Query for associated Opportunity, Quote, Order, or Account Pricing records related to the cart line items or asset records. These records adjust the base price based on effectivity dates during pricing or repricing.
- **[PricingElementServiceImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_pricingelementserviceimplementation_662248.htm&release=264.0.0&type=5)**  
    Uses pricing element pricing capabilities to retrieve the charges and adjustments for products in an opportunity, order, or quote from price lists administered in the Vlocity Product Console. PricingElementServiceImplementation also calculates price adjustments based on promotions also defined in Vlocity Product Console.
- **[PricingInitialization](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_pricinginitialization_662317.htm&release=264.0.0&type=5)**  
    The PricingInitialization implementation is a wrapper class that calls the default pricing implementation through the custom action in flows.
- **[PricingRulesFlowImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_pricingrulesflowimplementation_662336.htm&release=264.0.0&type=5)**  
    Calls the Pricing Rules flow to price line items. The Pricing Rules flow includes custom rule actions that invoke defined pricing rules. Pricing rules may, in turn, invoke classes or calculation procedures that set prices on the line items of the parent sObject passed into the flow.
- **[PricingRulesImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_pricingrulesimplementation_662356.htm&release=264.0.0&type=5)**  
    Runs all of the active rules for the line item type after running the default pricing implementation. The pricing rules include actions that could invoke classes or calculation procedures that set prices on line items of the parent sObject passed into the implementation.
- **[ProductRelationshipValidationImpl](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_productrelationshipvalidationimpl_662367.htm&release=264.0.0&type=5)**  
    Validates line items based on defined product relationships. The implementation checks for required or excluded products when a product is added to the list of line items.
- **[RepricingElementServiceImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_repricingelementserviceimplementation_662391.htm&release=264.0.0&type=5)**  
    Reprice line items based on the Price list entry that is attached to the product or promotion.
- **[RESTCPQChanger](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_restcpqchanger_662399.htm&release=264.0.0&type=5)**  
    Builds the command structure from the REST request, which is in JSON format. From the command structure, the system can get the command that is used in RESTResource.
- **[RetireABOAssetImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_retireaboassetimplementation_662410.htm&release=264.0.0&type=5)**  
    Change the provisioning status of the existing asset to Retired and creates a new asset with the Active provisioning status.
- **[RuleSetCombinationBatchJobRecord](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_rulesetcombinationbatchjobrecord_662421.htm&release=264.0.0&type=5)**  
    Generate RuleSet context combinations. The batch size is one or more and depends on the average number of rules in each ruleset.
- **[RuleSupport](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_rulesupport_662430.htm&release=264.0.0&type=5)**  
    Run a set of rules against a set of objects. These objects are defined in the flowMap parameter.
- **[SyncToOpportunity](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_synctoopportunity_662528.htm&release=264.0.0&type=5)**  
    Synchronize the line items of a quote to its parent opportunity, deleting existing opportunity line items and copying existing quote line items.
- **[UserContextParser](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_usercontextparser_662547.htm&release=264.0.0&type=5)**  
    Handle evaluation of a user context map by merging all the individual context keys.
- **[UserNotifier Implementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_usernotifier_implementation_662555.htm&release=264.0.0&type=5)**  
    Abstracts the notification framework used when sending notifications. You can invoke this implementation to send job completion or alert notification to the users.
- **[ValidateAddressImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_validateaddressimplementation_662653.htm&release=264.0.0&type=5)**  
    Use the Google Maps API to validate passed addresses.
- **[ValidationRulesFlowImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_validationrulesflowimplementation_662665.htm&release=264.0.0&type=5)**  
    Run the active compatibility rules that are defined in the Validation Rules flow. The flow includes rule actions that invoke compatibility rules. The ValidationRulesFlowImplementation and the Validation Rules flow are included in the managed package.
- **[ValidationRulesImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_validationrulesimplementation_662685.htm&release=264.0.0&type=5)**  
    ValidationRulesImplementation runs all active compatibility rulesCompatibility Rules for the object type in the item list.
- **[VersionAwareCatalogConfigLoader Class](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_versionawarecatalogconfigloader_class_662720.htm&release=264.0.0&type=5)**  
    Loads the configuration for VersionAwareCatalogService, defined in Version Aware Object Relationship metadata (VersionAwareObjectRelationship\_\_mdt).
- **[VersionAwareCatalogConfigLoader:loadConfig Method](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_versionawarecatalogconfigloader_loadconfig_method_662760.htm&release=264.0.0&type=5)**  
    Loads the configuration for the VersionAwareCatalog service, defined in the Version Aware Object Relationship metadata (VersionAwareObjectRelationship\_\_mdt).
- **[XLIBatchValidationConfiguration](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_xlibatchvalidationconfiguration_662835.htm&release=264.0.0&type=5)**  
    Configure the batch validation process. It defines the object to validate (Opportunity, Order, or Quote), where to get the data, the validation services to use, and which merge service to execute after validation.
- **[XLIBatchValidationNotification](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_xlibatchvalidationnotification_662893.htm&release=264.0.0&type=5)**  
    Send an email message with the validation results to the user who executed the batch validation process. It also updates the parent objects—Opportunity, Order, or Quote—on the validation results.
- **[XOMAutoTaskAssetizer](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_xomautotaskassetizer_662910.htm&release=264.0.0&type=5)**  
    Create assets from the corresponding order at the end of processing.