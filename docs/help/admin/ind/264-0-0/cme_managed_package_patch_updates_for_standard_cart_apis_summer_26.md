---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2665b007300640484aa5d3111bd64e29a8be54fc4577f9e0b31503c1fc920682
title: Patch Releases (Platform) Summer '26
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cme_managed_package_patch_updates_for_standard_cart_apis_summer_26.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cme_managed_package_patch_updates_for_standard_cart_apis_summer_26.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8e898e3c41427f72f1ad59cb8183274d306b81110b3100718f123048dee025f
description: This topic provides information on each Summer '26 Patch Release for Industries CPQ product area for the fixes made in Platform.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Patch Releases (Platform) Summer '26

This topic provides information on each Summer '26 Patch Release for Industries CPQ product area for the fixes made in Platform.

## CME 262.13

 
| Issue | Description |
| --- | --- |
| AssetToOrder fails with "Illegal assignment from String to Datetime" when an asset has an `AccountAppliedPromotion__c` record with a `CancellationDate__c` value. The cause is `CartServiceImpl.commitOrderPromoRelatedDiscounts()` reading `RequestDate__c` as a String and assigning it directly to a DateTime field without parsing. | String-to-DateTime parsing is added for `RequestDate__c` in `commitOrderPromoRelatedDiscounts()` before assignment. A date guard is also added to skip `OrderAppliedPromotion__c` creation when `CancellationDate__c` is already in the past. |
| In a Change order where a bundle is replaced with another bundle, calling GetCartSummary triggers PCP rule execution which modifies attribute values on the Add item. `ProvisioningStatus__c`, `BillingAccountId__c`, and `ServiceAccountId__c` are not included in the initial OrderItem query, so they are populated with default values and written back to the database, incorrectly resetting `ProvisioningStatus__c` from Deleted to New. | Include `ProvisioningStatus__c`, `BillingAccountId__c`, and `ServiceAccountId__c` in the OrderItem query during the GetCartSummary flow to preserve existing field values when PCP rules execute and OrderItems are updated. |
| When `OptimisedPromoCacheFlow` is disabled (the default), promotions configured with Update Scope set to "Update Item Only" are incorrectly applied to all child line items in the basket via the Standard DC API. This occurs in the legacy promotion path during AddAfterConfig. | In the legacy promotion path, a check is added to respect the promotion's Update Scope setting. When Update Scope is "Update Item Only", the promotion is applied only to the root or matched item and skipped for all child line items. This fix applies exclusively to the legacy path — the optimized flow already handles this correctly. |
| When a PCP rule assigns a blank value to a Currency (Number type) attribute via the ASSIGN action in the Standard Cart API, the transaction fails with a `NumberFormatException`. The same configuration works without issue in the Classic Cart API. The failure occurs in `CartPCPActionService.applyAssignActionToSingleValueAttr ibute()`, which attempts to parse the blank string as a number without first checking whether the value is empty. | A blank/empty value check is added in `applyAssignActionToSingleValueAttribute()` before attempting to parse the value for Number type attributes. A blank value is treated as clearing the field rather than triggering a parse, bringing behavior in line with the Classic Cart API. |
| When two or more product bundles are in the cart and one is deleted via the DeleteCartItems API, the response includes an unexpected `records: []` node. The ESM UI interprets this as a failure and does not remove the item from the cart view. The Classic API does not exhibit this behavior. | An empty check for the `records` node is added in the DeleteCartItems API response path so it is omitted when empty. The fix is tested against other APIs that use the same response preparation logic to avoid regressions. |
| When an eligibility rule uses a not-equals or not-contains entity filter condition, products with a null field value are handled differently depending on which API is in use. The Classic API correctly keeps such products visible, while the Standard Cart API incorrectly excludes them. | `NotEqualsStringEvaluator` and `NotContainsEvaluator` in the Standard Cart API are updated to return false when the evaluated field value is null, matching Classic API behavior. A new CPQ configuration setting is introduced to allow orgs to opt into this Classic-compatible null evaluation behavior. The setting defaults to false and must be explicitly enabled by orgs that require it. |

## CME 262.12

 
| Issue | Description |
| --- | --- |
| When a sales rep pulls an existing bundle asset into a basket, adds a new child product under a Virtual Product, and then deletes the original asset-sourced item, the delete fails with INVOKE-500. | The fix updates `removeDescendantIdFromParentLineItems` to scrub the child's ID from the parent's Virtual Product and Product Group item lists in addition to the flat item list it already cleans up. If a Virtual Product's item list is empty after removal, the list is dropped entirely. The scrub recurses through nested Virtual Products, not just one level. |
| A promotion compiles into one wrapper per root offer it applies to. The code that builds the cart response always reads only the first wrapper. If the matching wrapper is anywhere other than first position, the adjustment is silently dropped from the response. Both `createCartPromoNodes` and `createCartCompiledPromoNodes` have this flaw. | Both methods now loop through all wrappers instead of assuming the match is always first. Once the correct wrapper is found by product hierarchy path, the adjustment is added and the search stops. A unit test is added covering the case where the matching wrapper is not at index 0. |
| When a promotion with no price adjustments is disconnected via `deleteFromBasket`, the promotion node disappears from the response instead of appearing as disconnected. `iteratePromoObjects()` removes the ADJUSTMENTS node when the array is empty, then `hasAppliedPromo()` requires ADJUSTMENTS to be present before including a promotion in the response, causing the promotion to be dropped entirely. Promotions with adjustments are unaffected. | ADJUSTMENTS is removed from the `hasAppliedPromo()` check — promotion visibility now depends only on `appliedPromo` and `appliedPromoItem`. Adjustments are optional pricing data, not a prerequisite. A null guard is added in `CpqResponseService.processAppliedPromo()` to safely handle a missing adjustments node. |

## CME 262.11

 
| Issue | Description |
| --- | --- |
| In a Change order where a bundle is replaced with another bundle, calling GetCartSummary triggers PCP rule execution which modifies attribute values on the Add item. `ProvisioningStatus__c`, `BillingAccountId__c`, and `ServiceAccountId__c` are not included in the initial OrderItem query, so they are populated with default values and written back to the database, incorrectly resetting `ProvisioningStatus__c` from Deleted to New. | Include `ProvisioningStatus__c`, `BillingAccountId__c`, and `ServiceAccountId__c` in the OrderItem query during the GetCartSummary flow to preserve existing field values when PCP rules execute and OrderItems are updated, preventing default values from overwriting committed data. |
| In the MACD journey, when `replaceOffer` is called and a promotion is applied to the newly added offer, the `OrderAppliedPromotion` record is created correctly but the discounted price is not applied to the corresponding OrderItem record. | A code-level fix was applied to use a Map instead of a List in the `AppliedPromotions` node. |
| In the ESM Cart, when a parent product has optional children configured with a minimum group quantity of 1, deleting an optional child product triggers a minimum group cardinality violation error. Although the child item is successfully deleted in the backend, the error popup prevents the cart UI from refreshing, leaving the deleted item still visible in the cart. | The delete response no longer incorrectly includes a cart-level cardinality violation error for this scenario. The ESM Cart UI now refreshes correctly after a child item is deleted, accurately reflecting the updated cart contents. |
| When a Context Rule is defined on AdjustmentData and a manual adjustment is applied on an OTC charge on a line item, the Context Rule set failure message is displayed immediately without executing the associated rule condition. The root cause is a `NullPointerException` in `ContextRuleService` caused by `PricingAdjustmentEligibilityService` invoking it without initializing `CpqCartDocument`. | `PricingAdjustmentEligibilityService` is updated to pass the `CpqCartDocument` instance when constructing or invoking `ContextRuleService`, so that `this.cartDocument` is properly initialized before rule condition evaluation begins. |
| In Standard Cart APIs, when a Product Relationship of type "Modify Attributes" is configured to dynamically include or exclude attribute picklist values based on a controlling attribute via entity filter, the Include action does not work after an Exclude action has run. This occurs regardless of whether `ResetUserValuesForPCP` is set to true or false. | The fix ensures Include actions work correctly in cross-bundle scenarios for Modify Attributes rules in CPQ Standard Cart APIs. When a controlling attribute in one bundle triggers an Include action on a target attribute in a related bundle across separate requests, the included values now reappear correctly. |

## CME 262.10

 
| Issue | Description |
| --- | --- |
| The Standard Cart API fails to dynamically reflect "Modify Attribute" advanced rule changes in the UI. While backend metadata updates correctly, such as hiding parent attributes when a child is added, the UI only updates after a manual cart refresh. Classic APIs are unaffected. | The fix addresses the missing `itemUpdated` node in the `postCartItems` Standard Cart API response. The API now returns this node to ensure attribute-rule changes propagate to the UI immediately, matching Classic behavior. This change is fully backward-compatible and disabled by default under the `SUPPORT_MODIFY_ATTRIBUTE_ITEM_UPDATED_FEATURE` flag (default value: false). |
| In Standard DC APIs, when a promotion is associated with a product bundle with siblings at the 3rd or deeper level of hierarchy, adding the promotion to the basket results in duplicate line numbers for sibling line items. The duplicates are not visible in the `addToBasket` API response, but when the cart is created from the basket, the duplicate line numbers are reflected on the OrderItem records. | The root cause is incorrect logic in `CpqCartUtil.fetchMaxChildLineNumber()`. The current substring operation uses a hardcoded offset of 5, which only works when the parent line number is at the root level. The fix replaces this with `lineNumber.substring(parentLineNumber.length() + 1)` to correctly extract the child segment regardless of hierarchy depth. |
| When siblings exist at the 2nd level of hierarchy, their line numbers do not respect the display sequence defined in the product bundle hierarchy. | The root cause is that line items are added to the basket by iterating over `appliedPromoItemWrappers` in `PromotionService`, and this list has no defined ordering. The fix sorts `appliedPromoItemWrappers` by the hierarchy display sequence before iteration, ensuring assigned line numbers match the order defined in EPC/Product Designer. |

## CME 262.8

 
| Issue | Description |
| --- | --- |
| In the Preview Offers API, when Advanced Rules auto-removed a sibling product, the removed item appeared in the response with `quantity=0` but `priceResult=null`, because `priceAddOnProducts()` was called before Advanced Rules execution. | The fix moves the add-on pricing call to after `runValidationRules()`. This addressed the original issue but introduced a regression where bundles with optional add-ons started throwing `NoValidPleException`, since `getTightestMatchEntries()` ran against a fully populated `cartDocument` but pricing data was only fetched for add-on hierarchy paths, leaving the root product absent from `pricingInfoMap`. |

## CME 262.6

 
| Issue | Description |
| --- | --- |
| In Standard Cart APIs, when adding a product with a required attribute to the cart, the error message is not populated under the `attributeCategories.records[0].productAttributes.record s[0].messages` node in the `postCartItems` API response. Classic APIs correctly populate this node, and ESM depends on it, causing failures due to this behavioral gap in Standard APIs. | Two root causes combine to produce this gap. In Standard Cart APIs, `TranslationServiceImpl` skips translation for the `attributeCategories` node, leaving error message labels unresolved. In the managed package, `parseJSONResultMap()` is called with `skipParsingOtherAttributeFields=true`, causing the `messages` node to be omitted from the parsed output. The fix applies translation for `attributeCategories` in core and removes the skip flag in the package, ensuring the `messages` node is correctly included and translated in the Standard Cart API response. |
| When using the Standard DC API flow (`AssetToBasket` → `DeleteFromBasket` → `CreateEcomCart`), disconnecting a promotion fails to generate the corresponding Order Price Adjustment record with the action "Disconnect." During the `DeleteFromBasket` step, the pricing engine skips pricing keys and promotion adjustment nodes for disconnected items, leaving the Pricing Log Data incomplete. When `CreateEcomCart` processes this incomplete data, it has no adjustment node to persist, resulting in a missing Order Price Adjustment record — an inconsistency not seen in the AssetToOrder or Classic DC API flows. | Relaxed the pricing conditions in `hasActivePromotion` (generatePricingKeys step) and `isPricingVariableApplicable` (applyPromotionOverridesAndAdjustments step) to allow disconnected promotion items to flow through pricing and generate the required adjustment node in the Pricing Log Data. This ensures the `CreateEcomCart` API correctly creates the Order Price Adjustment record with action "Disconnect," covering both price adjustment and price override scenarios caused by an adjustment. |
| When adding a child product in an Amend order, an Internal Server Error is thrown in the UI. However, in the backend, the product is added successfully. | The fix updates the AddToCart and DeleteCartItem components in the Amend Order flow to ensure that this error no longer occurs. |