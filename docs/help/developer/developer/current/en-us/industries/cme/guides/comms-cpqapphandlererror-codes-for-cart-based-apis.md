---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9aff7f97f598a00e938f100ef6440ab709e27049ba9d118c1723ace9b06d67c2
title: CpqAppHandlerError Codes for Cart-Based APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-cpqapphandlererror-codes-for-cart-based-apis.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-cpqapphandlererror-codes-for-cart-based-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ac515be697a689605a7761794fd7cbd63e533fe3df59eba87f273597bb3d620
products:
  - Industry Solutions
---
# CpqAppHandlerError Codes for Cart-Based APIs

Out of the box, error messages in CpqAppHandlerErrors.cls are based on custom labels. You define all CpqAppHandler error messages in the CpqAppHandlerErrors class, then create the translations for these messages.

Each error must have:

- A unique integer code.

- A default error message. You may use this message to construct the JSONMessage. The out of box error messages defined in the CpqAppHandlerErrors class are not intended to be translated because the error code is used to get the translated error message.

The following is the via_cpq/classes/CpqAppHandlerErrors.cls:

```nolang
public class CpqAppHandlerErrors {

    // General Cart Errors - 100
    public static CpqAppHandlerError INVALID_CART_ID = new CpqAppHandlerError('100', Label.CPQInvalidCartID);
    public static CpqAppHandlerError NO_RESULTS_FOUND  = new CpqAppHandlerError('101', Label.CPQNoResultsFound);
    public static CpqAppHandlerError INVALID_CATALOG_ID = new CpqAppHandlerError('102', Label.CPQInvalidCatalogID);
    public static CpqAppHandlerError INVALID_ACCOUNT_ID = new CpqAppHandlerError('103', Label.InvalidAccountId);
    public static CpqAppHandlerError INVALID_ASSET_ID = new CpqAppHandlerError('104', Label.InvalidAssetId);
    public static CpqAppHandlerError NO_PARAMS_FOUND = new CpqAppHandlerError('105', Label.NoParamsFound);
    public static CpqAppHandlerError NO_URL_PASSED = new CpqAppHandlerError('106', Label.NoURLPassed);
    public static CpqAppHandlerError KEY_GENERATION_ERROR = new CpqAppHandlerError('107', Label.KeyGenerationError);
    public static CpqAppHandlerError INVALID_PREMISES_ID = new CpqAppHandlerError('108', Label.InvalidPremisesId);

    // Product Errors - 120
    public static CpqAppHandlerError INVALID_COMPARE_PRODUCT_ID = new CpqAppHandlerError('120', Label.CPQNoValidProdID);
    public static CpqAppHandlerError MIN_NUMBER_PRODUCT_COMPARE = new CpqAppHandlerError('121', Label.CPQMinTwoProd);
    public static CpqAppHandlerError INVALID_PBE_ID = new CpqAppHandlerError('122', Label.CPQInvalidPBEID);

    // Item Errors - 140
    public static CpqAppHandlerError INVALID_ITEM_ID = new CpqAppHandlerError('140', Label.CPQInvalidItemID);
    public static CpqAppHandlerError VALIDATION_ERROR_DELETE  = new CpqAppHandlerError('141', Label.CPQItemCannotBeDeleted);
    public static CpqAppHandlerError INVALID_QUANTITY  = new CpqAppHandlerError('142', Label.CPQInvalidQLI);

    public static CpqAppHandlerError NO_ITEMS_TO_ADD  = new CpqAppHandlerError('143', Label.CPQNoItemsToAdd);
    public static CpqAppHandlerError NO_ITEMS_TO_UPDATE  = new CpqAppHandlerError('144', Label.CPQNoItemsToUpdate);
    public static CpqAppHandlerError NO_ITEMS_TO_DELETE  = new CpqAppHandlerError('145', Label.CPQNoItemsToDelete);
    public static CpqAppHandlerError VALIDATION_ERROR_ADD  = new CpqAppHandlerError('146', Label.CPQNoItemsToDelete);
    public static CpqAppHandlerError NO_ITEMS_TO_CLONE  = new CpqAppHandlerError('147', Label.CPQNoItemsToClone);

    public static CpqAppHandlerError ADD_SUCCESSFUL  = new CpqAppHandlerError('150', Label.CPQAddSuccess);
    public static CpqAppHandlerError UPDATE_SUCCESSFUL  = new CpqAppHandlerError('151', Label.CPQUpdateSuccessful);
    public static CpqAppHandlerError DELETE_SUCCESSFUL  = new CpqAppHandlerError('152', Label.CPQDeleteSuccessful);
    public static CpqAppHandlerError CLONE_SUCCESSFUL  = new CpqAppHandlerError('153', Label.CPQCloneSuccessful);

    // Attribute Errors - 160
    public static CpqAppHandlerError NO_ATTRIBUTE_FOUND = new CpqAppHandlerError('160', Label.CPQNoAttributesFilters);
    public static CpqAppHandlerError ATTRIBUTE_MODIFICATION_SUCCESSFUL = new CpqAppHandlerError('161', Label.CPQAttributesModifySuccess);
    public static CpqAppHandlerError NO_ATTRIBUTE_MODIFICATION = new CpqAppHandlerError('162', Label.CPQNoAttributesToModify);
    // Pricing Errors - 180
    public static CpqAppHandlerError PRICELIST_INVALID  = new CpqAppHandlerError('181', Label.CPQInvalidPriceList);

    // Other errors - 200
    public static CpqAppHandlerError REQUIRED_FIELDS_MISSING = new CpqAppHandlerError('200', Label.CPQReqFieldMissing);
    public static CpqAppHandlerError INSERT_FAILED = new CpqAppHandlerError('201', Label.CPQInsertFailed);
    public static CpqAppHandlerError INVALID_OBJECT_TYPE = new CpqAppHandlerError('202', Label.CPQInvalidObjectType);
    public static CpqAppHandlerError VALUE_MISSING = new CpqAppHandlerError('203', Label.CPQPleaseEnterValue);
    public static CpqAppHandlerError REQUIRED_ATTR_MISSING = new CpqAppHandlerError('204', Label.CPQAttributeMissing);
    public static CpqAppHandlerError INVALID_PARAM = new CpqAppHandlerError('205', Label.CPQInvalidParameter);
    public static CpqAppHandlerError VALIDATION_INFO = new CpqAppHandlerError('206', Label.CPQValidationInfo);
    public static CpqAppHandlerError VALIDATION_WARN = new CpqAppHandlerError('207', Label.CPQValidationWarning);
    public static CpqAppHandlerError VALIDATION_ERROR = new CpqAppHandlerError('208', Label.CPQValidationError);

    // Generic catch all Error messages
    public static CpqAppHandlerError GENERIC_PRODUCT_SERVICE_EXCEPTION = new CpqAppHandlerError('209', Label.CPQProductServiceException);
    public static CpqAppHandlerError GENERIC_ITEM_SERVICE_EXCEPTION = new CpqAppHandlerError('210', Label.CPQItemServiceException);
    public static CpqAppHandlerError GENERIC_PRICING_SERVICE_EXCEPTION = new CpqAppHandlerError('211', Label.CPQPricingServiceException);

    //Other errors continued
    public static CpqAppHandlerError CLONE_FAILED = new CpqAppHandlerError('212', Label.CPQCloneFailed);
    public static CpqAppHandlerError UPDATE_FAILED = new CpqAppHandlerError('213', Label.CPQUpdateFailed);
    public static CpqAppHandlerError SUBMIT_FAILED = new CpqAppHandlerError('214', Label.CPQSubmitFailed);
    public static CpqAppHandlerError FDO_FAILED = new CpqAppHandlerError('215', Label.CPQFdoFailed);
    public static CpqAppHandlerError ACCOUNT_INACTIVE = new CpqAppHandlerError('216', Label.CPQAccountInactiveOrExpired);

    //Bundle Error/Warning messages - 220
    public static CpqAppHandlerError BUNDLE_HAS_ERRORS = new CpqAppHandlerError('220', Label.ThisBundleHasErrors);
    public static CpqAppHandlerError BUNDLE_HAS_WARNINGS = new CpqAppHandlerError('221', Label.ThisBundleHasWarnings);

    //Promotion Service Errors - 300
    public static CpqAppHandlerError GENERIC_PROMOTION_SERVICE_EXCEPTION = new CpqAppHandlerError('310', Label.CPQPromotionServiceException);
    public static CpqAppHandlerError MULTIPLE_CONTEXT_NODES_DETECTED = new CpqAppHandlerError('320', Label.CPQMultipleNodesDetected);
    public static CpqAppHandlerError CARDINALITY_EXCEPTION = new CpqAppHandlerError('330', Label.CPQPromotionCardinalityException);
    public static CpqAppHandlerError PAST_OR_ENDOFLIFE_PRODUCTS_EXCEPTION = new CpqAppHandlerError('340', Label.CPQPastOrEndOfLifeProductException);
    public static CpqAppHandlerError PROMOTION_PAST_OR_ENDOFLIFE_PRODUCTS_EXCEPTION = new CpqAppHandlerError('340', Label.CPQPromotionPastOrEndOfLifeProductException);

    //Override Service Errors - 400
    public static CpqAppHandlerError CARDINALITY_OVERRIDE_SERVICE_EXCEPTION = new CpqAppHandlerError('410', Label.CPQCardinalityOverrideServiceException);
    public static CpqAppHandlerError CART_UPGRADE_EXCEPTION = new CpqAppHandlerError('420', Label.CPQCartUpgradeException);

    public static CpqAppHandlerError GENERIC_PRODUCT_HIERARCHY_EXCEPTION = new CpqAppHandlerError('230', Label.CPQIncorrectProdConfig);

    public static CpqAppHandlerError RULE_CODE_FAIL_LEVEL_HARD_FAIL = new CpqAppHandlerError('301', Label.CPQRuleConditionHardFail);
    public static CpqAppHandlerError RULE_CODE_FAIL_LEVEL_SOFT_FAIL = new CpqAppHandlerError('302', Label.CPQRuleConditionSoftFail);
    public static CpqAppHandlerError RULE_CODE_FAIL_LEVEL_SOFT_PASS = new CpqAppHandlerError('303', Label.CPQRuleConditionSoftPass);

    public static CpqAppHandlerError CANNOT_CANCEL = new CpqAppHandlerError('304', Label.CannotCancel);
    public static CpqAppHandlerError CANCEL_SUCCESSFUL = new CpqAppHandlerError('305', Label.CancelSuccessful);
    public static CpqAppHandlerError CANCEL_FAILED = new CpqAppHandlerError('306', Label.CancelFailed);
    public static CpqAppHandlerError CANCEL_RETRY = new CpqAppHandlerError('307', Label.CancelRetry);
    public static CpqAppHandlerError CANCEL_ORDER_INVALID_SUBMIT_STATUS = new CpqAppHandlerError('308', Label.CancelOrderInvalidSubmitStatus);
    public static CpqAppHandlerError CANCEL_ACCEPTED = new CpqAppHandlerError('309', 'Cancellation is accepted.');//CMT-5552 can not add Custom label in patch. We can fix it in v105

    // Discount messages - 500
    public static CpqAppHandlerError DISCOUNT_ADD_SUCCESSFUL = new CpqAppHandlerError('510', Label.CPQDiscountAddedSuccess);
    public static CpqAppHandlerError DISCOUNT_CONFIGURE_SUCCESSFUL = new CpqAppHandlerError('520', Label.CPQDiscountConfigSuccess);
    public static CpqAppHandlerError DISCOUNT_CLONE_SUCCESSFUL = new CpqAppHandlerError('530', Label.CPQDiscountCloneSuccess);
    public static CpqAppHandlerError DISCOUNT_DELETE_SUCCESSFUL = new CpqAppHandlerError('540', Label.CPQDiscountDeleteSuccess);
    public static CpqAppHandlerError DISCOUNT_SUBMIT_SUCCESSFUL = new CpqAppHandlerError('550', Label.CPQDiscountSubmitSuccess);

    public static CpqAppHandlerError DISCOUNT_ADD_FAIL = new CpqAppHandlerError('560', Label.CPQDiscountAddedFailed);
    public static CpqAppHandlerError DISCOUNT_CONFIGURE_FAIL = new CpqAppHandlerError('570', Label.CPQDiscountConfigFailed);
    public static CpqAppHandlerError DISCOUNT_CLONE_FAIL = new CpqAppHandlerError('580', Label.CPQDiscountCloneFailed);
    public static CpqAppHandlerError DISCOUNT_DELETE_FAIL = new CpqAppHandlerError('590', Label.CPQDiscountDeleteFailed);
    public static CpqAppHandlerError DISCOUNT_SUBMIT_FAIL = new CpqAppHandlerError('600', Label.CPQDiscountSubmitFailed);
    public static CpqAppHandlerError DISCOUNT_UNAPPROVED = new CpqAppHandlerError('610', Label.CPQDiscountUnapproved);
    public static CpqAppHandlerError DISCOUNT_ALREADY_SUBMITTED = new CpqAppHandlerError('620', Label.CPQDiscountAlreadySubmitted);

    //Offer Migration Plans Errors - 700
    public static CpqAppHandlerError GENERIC_OFFER_MIGRATION_PLAN_EXCEPTION = new CpqAppHandlerError('710', Label.CPQOfferMigrationPlanServiceException);
    public static CpqAppHandlerError CANNOT_REPLACE_SAME_OFFER_EXCEPTION = new CpqAppHandlerError('720', Label.CPQCannotReplaceSameOfferException);
    public static CpqAppHandlerError NO_REPLACEABLE_OFFER_IN_CART_EXCEPTION = new CpqAppHandlerError('730', Label.CPQNoReplaceableOfferInCart);
    public static CpqAppHandlerError ALL_DISCONNECTED_COMPONENTS_EXCEPTION = new CpqAppHandlerError('740', Label.CPQAllDisconnectedComponents);

    //Replace offer service errors - 800
    public static CpqAppHandlerError GENERIC_REPLACE_OFFER_SERVICE_EXCEPTION = new CpqAppHandlerError('810', Label.CPQReplaceOfferServiceException);
    public static CpqAppHandlerError PROMOTION_ITEM_EXCEPTION = new CpqAppHandlerError('820', Label.CPQPromotionItemException);
    public static CpqAppHandlerError REPLACEMENT_SUCCESSFUL = new CpqAppHandlerError('830', Label.CPQReplaceSuccess);
    public static CpqAppHandlerError NO_REPLACEMENT_PERFORMED = new CpqAppHandlerError('840', Label.CPQNoReplacementPerformed);

    //Compare offer service errors - 900
    public static CpqAppHandlerError GENERIC_COMPARE_OFFER_SERVICE_EXCEPTION = new CpqAppHandlerError('910', Label.CPQCompareOfferServiceException);
    public static CpqAppHandlerError TARGET_NOT_FOUND_EXCEPTION = new CpqAppHandlerError('920', Label.CPQCompareTargetNotFoundException);

    public class CpqAppHandlerError {
        public String code;
        public String message;

        public CpqAppHandlerError(String code, String message) {
            this.code = code;
            this.message = message;
        }
    }
}
```
