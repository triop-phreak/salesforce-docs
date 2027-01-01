---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 582050844c48eb87594a7b621a71d345f99d013fd62057451e55ec6bbb119f3f
title: Customize Contract Resolution with Apex Hooks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_resolve_contracts_with_apex_hooks.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_resolve_contracts_with_apex_hooks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c242a5247ab2aa27f256654e875733df7c14341da88d27491d00db75c96a3fc4
description: When multiple contracts apply to the same product and account, Salesforce selects a contract by matching the account, product, and product selling model, along with the contract currency and effective date. To resolve contracts using your own logic, add custom Apex logic to override the default resolution and select the contract for each product.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Customize Contract Resolution with Apex Hooks

When multiple contracts apply to the same product and account, Salesforce selects a contract by matching the account, product, and product selling model, along with the contract currency and effective date. To resolve contracts using your own logic, add custom Apex logic to override the default resolution and select the contract for each product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

The hook runs when a new purchase is created or when a subscription is amended, renewed, or canceled. It applies the resolved contracts to the transaction.

For subscription products, contract resolution using Apex hooks runs for each product and product selling model combination. Set the `runDefaultResolution` flag in your response to control how Salesforce resolves line items that your Apex logic doesn't resolve. When enabled, Salesforce uses the default resolution logic for the remaining line items. When disabled, Salesforce uses only the contracts returned by your Apex logic, and unresolved line items use the price book list price.

For a contract to apply, it must be active, use the same currency as the transaction, and have a valid item price for the pricing date.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Salesforce doesn't validate the contracts that your Apex logic resolves. If your logic returns an inactive or expired contract, Salesforce doesn't reject it, but the price falls back to the price book list price.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_example.png)

Example

This sample shows the structure of a contract resolution hook.

```
// Override resolveContracts to tell Commerce which contract price applies to each cart line.
  // The framework calls this once per pricing request with the buyer's account and the lines
  // being priced; you return, per line, the ContractItemPrice that should be used. Downstream
  // pricing then reads the negotiated price from the contract records you selected here.
  //
  // This sample resolves contract prices directly from Salesforce ContractItemPrice records, but
  // you can adapt it to call an external contract system instead. The key rules it demonstrates:
  //   - Effective-dated: only contract prices active on the request's effective date are eligible.
  //   - Currency-aware: only prices in the request's currency are considered.
  //   - Overlap handling: when a product has more than one eligible contract price, the row with
  //     the latest StartDate wins, and CreatedDate breaks same-day ties.
  //
  // NOTE: resolveContracts and the default-resolution controls are available on API v264+.
  public override commercestorepricing.ContractResolutionResponse resolveContracts(
    commercestorepricing.ContractResolutionRequest request
  ) {
    commercestorepricing.ContractResolutionResponse response = request.newResponse();

    // Controls what happens to lines this method does NOT resolve. With default resolution
    // enabled, any unresolved line falls back to standard Salesforce pricing (e.g. list price).
    // Call response.disableDefaultResolution() instead if this extension should be the sole
    // authority and unresolved lines must not be priced by the platform.
    response.enableDefaultResolution();

    try {
      // Request context: the buyer account, the currency to price in, and the point in time the
      // contract must be active for. Fall back to "now" when the caller did not specify a date.
      String accountId       = request.getAccountId();
      String currencyIsoCode = request.getCurrencyIsoCode();
      Datetime effectiveDate = (request.getEffectiveDate() == null)
        ? System.now()
        : request.getEffectiveDate();

      // Each request item represents one cart line to resolve a contract for.
      List<commercestorepricing.ContractPricingRequestItem> items = request.getRequestItems();
      if (items == null || items.isEmpty() || String.isBlank(accountId)) {
        // Nothing to resolve (or no account) - return early and let default resolution handle it.
        return response;
      }

      // Gather the product Ids up front so we can resolve the whole request in a single SOQL query
      // rather than querying per line. This keeps the extension within Apex governor limits even
      // for large carts (bulkification).
      Set<String> productIds = new Set<String>();
      for (commercestorepricing.ContractPricingRequestItem item : items) {
        if (String.isNotBlank(item.getProductId())) {
          productIds.add(item.getProductId());
        }
      }
      if (productIds.isEmpty()) {
        return response;
      }

      // Query every eligible contract price for these products in one shot, then pick a winner per
      // product below. Notes on the query:
      //   - Contract.AccountId = :accountId  -> only this buyer's contracts.
      //   - StartDate/EndDate bounds          -> only contracts active on the effective date
      //                                          (a null EndDate means open-ended / no expiry).
      //   - CurrencyIsoCode = :currencyIsoCode-> only prices in the requested currency.
      //   - WITH SYSTEM_MODE                  -> contract pricing lives in system-owned data the
      //                                          storefront buyer typically cannot read directly,
      //                                          so we query in system mode. Remove this if you
      //                                          intend the query to respect the running user's
      //                                          permissions.
      //   - ORDER BY ItemId, StartDate DESC, CreatedDate DESC -> groups rows by product and puts
      //                                          the winning row (latest start, newest tie-break)
      //                                          first within each product group.
      // Key by Id (not String): the Apex Id type normalizes 15- and 18-char ids on both put
      // and get, so a 15-char productId from one storefront surface (e.g. cart) still matches
      // the 18-char ItemId that SOQL always returns. A String-keyed map compares exact
      // characters and can miss, resolving PDP and cart differently for the same product.
      Map<Id, ContractItemPrice> contractsByProduct = new Map<Id, ContractItemPrice>();
      for (ContractItemPrice cip : [
          SELECT Id, ContractId, ItemId, ProductSellingModelId, Price, StartDate
          FROM ContractItemPrice
          WHERE Contract.AccountId = :accountId
            AND ItemId IN :productIds
            AND StartDate <= :effectiveDate
            AND (EndDate = null OR EndDate >= :effectiveDate)
            AND CurrencyIsoCode = :currencyIsoCode
          WITH SYSTEM_MODE
          ORDER BY ItemId, StartDate DESC, CreatedDate DESC
      ]) {
        // Because of the ORDER BY, the first row seen for each product is the winner; keep it and
        // ignore any later (older) rows for the same product.
        if (!contractsByProduct.containsKey(cip.ItemId)) {
          contractsByProduct.put(cip.ItemId, cip);
        }
      }

      // Report the resolved contract for each line back to the framework. putContractForLine tells
      // Commerce which ContractId + ContractItemPrice to apply for this product / selling model.
      // Lines with no matching contract are simply left unresolved and handled per the default
      // resolution setting chosen above.
      for (commercestorepricing.ContractPricingRequestItem item : items) {
        ContractItemPrice cip = contractsByProduct.get(item.getProductId());
        if (cip != null) {
          response.putContractForLine(
            item.getProductId(),
            item.getPsmId(),
            cip.ContractId,
            cip.Id
          );
        }
      }

    } catch (Exception e) {
      // Fail safe: swallow and log so a runtime error here does not break the whole pricing
      // request. Unresolved lines then follow the default resolution behavior. Replace this with
      // your own logging/alerting as appropriate.
      System.debug('resolveContracts failed, message: ' + e.getMessage() + ', stacktrace: ' + e.getStackTraceString());
    }

    return response;
  }
```

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_warning.png)

Warning If you have custom `processPrice` or `processTransactionalPrice` implementations that don't call `super`, explicitly call `resolveContracts` from within those implementations. This requirement applies to both custom and default contract resolution.

#### See Also

- [Offer Contract-Based Pricing to a B2B Buyer](https://help.salesforce.com/s/articleView?id=commerce.comm_offer_contract_pricing_to_buyer.htm&release=264.0.0&type=5 "Create a contract to define negotiated prices for a specific buyer account. Contracts override standard price book prices, ensuring buyers see their negotiated prices across store pages.")
- [Customize B2B Store Pricing with Apex Hooks](https://help.salesforce.com/s/articleView?id=commerce.comm_customize_pricing_apex_hooks.htm&release=264.0.0&type=5 "To support unique pricing scenarios, add custom Apex logic to your pricing procedure plans. You can use Apex hooks to apply custom business logic that modifies the pricing context before or after your pricing procedure runs. Apex hooks are custom code that run at specific points in the pricing procedure plan.")
- [Contract-Based Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_contract_based_pricing.htm&language=en_US)