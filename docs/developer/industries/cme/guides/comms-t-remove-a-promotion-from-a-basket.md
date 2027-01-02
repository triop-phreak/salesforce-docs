---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a96c50f96aad249fa71dd24923b7f54269143ed8b66ce0e29a389985166f8051
title: Remove a Promotion from a Basket
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-remove-a-promotion-from-a-basket.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-remove-a-promotion-from-a-basket.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70234e18adcf93b635152e1da118e02ba31ab2f50d8a8ddc232f31d465b6be9b
products:
  - Industry Solutions
---
# Remove a Promotion from a Basket

The [DeleteServices](https://help.salesforce.com/s/articleView?id=ind.comms_t_cpq_configuration_settings_reference_148927.htm&type=5) configuration setting determines whether line items are deleted. Setting DeleteServices to No prevents line items from being deleted while setting DeleteServices to Yes allows line items to be deleted.

If there is an asset on which a promotion is already applied and you convert that asset into a basket using assetToBasket operation, and if you want to remove the existing promotion (whose Action is Change) from this basket, then in the request payload you must make the following changes for the promotion cancellation to take effect:

`Rest End Point :: POST /v3/catalogs/{CATALOGCODE}/basket/{CartContextKey}?context={"accountId":"02i4P000009ion5QAA”}&isloggedin=true`

In addition, when deleting a promotion from a basket, the following parameters are available:

- basketAction = The action to perform, such as DeleteFromBasket.

- offer = promotion code to delete.

- appliedAction: The action of the applied promotion (Apply, Add, or Existing).

- bundleContextKey: The bundle context key from which a child product needs to be deleted. If a basket includes multiple promotions of the same type applied to a similar product object, include the bundleContextKey parameter in the delete promotion call. This parameter is supported by CME Winter '20 and later releases.

- cancellationDate: The cancellation date for a promotion in the case of a MACD order.

- cancellationReason: The reason for the cancellation of the promotion in the case of MACD order.

The following is an example of removing a promotion from a basket:

```nolang
POST /services/apexrest/{namespace}/catalogs/{catalog_code}/basket/{basket_key}?context={"accountId":"account_ID"}&isloggedin=true

Request body:
{
  "basketAction":"deleteFromBasket",
  "offer":"promotion_code",
  "appliedAction":"Add",
  "bundleContextKey":"bundle_context_key",
  "cancellationDate": "2021-08-19T16:33:21.080Z",
  "cancellationReason": "No longer needed"
}
```
