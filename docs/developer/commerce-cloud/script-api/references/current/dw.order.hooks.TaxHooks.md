---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3208a6eb563deca958f72804b866dab942d8bc107ba8cb8e76b1a871ba4b1354
title: Class TaxHooks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.hooks.TaxHooks.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.TaxHooks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e7d5e7d3c15dfa35fe40818e1d8dee920bdeedeeb537209efef6cad2e1c9a9a
products:
  - B2C Commerce
---

# Class TaxHooks

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.order.hooks.TaxHooks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.TaxHooks.md)

This interface represents tax extension points for Commerce App tax providers.


These hooks provide integration points for external tax calculation services installed via the Commerce App
framework. They are distinct from the legacy `dw.order.calculateTax` extension point.


**IMPORTANT:** These hooks should **only** be implemented and registered by Commerce Apps
(applications installed via the Commerce App framework with a CAP file). They are not intended for custom merchant
cartridges or storefront implementations. Merchants who want custom tax calculation logic should use the legacy
`dw.order.calculateTax` extension point instead.


Hook Registration A function must be defined inside a JavaScript source and must be exported. The script
with the exported hook function must be located inside a site cartridge. Inside the site cartridge a
`package.json` file with a 'hooks' entry must exist:


```
"hooks": "./hooks.json"
```



The hooks entry links to a JSON file, relative to the `package.json` file. This file lists all registered
hooks inside the hooks property:




```
"hooks": [
   {"name": "sfcc.app.tax.calculate", "script": "./calculate.js"},
   {"name": "sfcc.app.tax.commit", "script": "./commit.js"},
   {"name": "sfcc.app.tax.cancel", "script": "./cancel.js"}
]
```



A hook entry has a `name` and a `script` property:



- The `name`contains the extension point name (the hook name).
- The `script`contains the script path relative to the hooks file, with the exported hook  function.



**Function Naming Convention:** The exported JavaScript function name must match the last segment of the
extension point name, for example, `calculate`, `commit`, `cancel`..


Order Lifecycle Context Each hook fires at a specific point in the order lifecycle:

- **calculate:**Fires during basket calculation on every basket operation (e.g., adding items,  changing quantities, updating shipping). Calculates tax amounts for the basket line items.
- **commit:**Fires immediately after successful order creation (order status `CREATED`).  Notifies the tax provider that the order has been created and tax amounts should be committed.
- **cancel:**Fires on order cancellation or failure. Notifies the tax provider to void or cancel  previously committed tax amounts.

Hook Precedence

- When `sfcc.app.tax.calculate`is registered, it takes precedence over the legacy  `dw.order.calculateTax`hook.
- If the Commerce App hook is not registered, the platform falls back to `dw.order.calculateTax`(if  registered).
- If neither hook is available, the platform uses default platform tax calculation.



**Important:** If you override the `dw.order.calculate` hook (the parent basket calculation
hook), the platform's tax hook selection logic is bypassed entirely. In this case, if you want to use Commerce App
tax providers, you must manually invoke the `sfcc.app.tax.calculate` hook from within your custom
`dw.order.calculate` implementation.


SCAPI Behavior


SCAPI requests with `ScapiHookExecutionEnabled` disabled bypass all hooks (both Commerce App tax hooks and
the legacy `dw.order.calculateTax` hook) and go straight to the default platform tax calculation.


Hook Arguments and Return Types

- **calculate:**Receives a `dw.order.LineItemCtnr`(typically a  `dw.order.Basket`) as the first argument. Must return a `dw.system.Status`object (or  `null`for success).
- **commit:**Receives a `dw.order.Order`object as the first argument. Must return a  `dw.system.Status`object (or `null`for success).
- **cancel:**Receives a `dw.order.Order`object as the first argument. Must return a  `dw.system.Status`object (or `null`for success).

Error Handling
For calculate hook:

- **Always blocks on error:**Both returning a `Status.ERROR`and throwing an exception  prevent the basket calculation from completing successfully. The platform logs the error and halts the current basket  operation. Since order creation requires a successful basket calculation, this also prevents orders from being  created with incorrect tax amounts.

For commit hook:


The Commerce App developer chooses whether errors should block order creation by how they handle errors in their hook
implementation:



- **Non-blocking error:**Catch exceptions and return a `Status.ERROR`. The platform logs  the error as a warning and continues with the order lifecycle. Use this when the tax provider is temporarily  unavailable but the order should still be created.    
  ```
  return new Status(Status.ERROR, 'TAX_COMMIT_FAILED', 'Details about the failure');
  ```

- **Blocking error:**Let exceptions propagate (don't catch them). The platform logs the error and  rolls back the order lifecycle operation, preventing the order from being created.    
  ```
  throw new Error('Tax provider unavailable');
  ```


For cancel hook:


The Commerce App developer chooses whether errors should block order cancellation by how they handle errors in their
hook implementation:



- **Non-blocking error:**Catch exceptions and return a `Status.ERROR`. The platform logs  the error as a warning and continues with the order lifecycle. Use this when the tax provider is temporarily  unavailable but the order cancellation should still proceed.    
  ```
  return new Status(Status.ERROR, 'TAX_CANCEL_FAILED', 'Details about the failure');
  ```

- **Blocking error:**Let exceptions propagate (don't catch them). The platform logs the error and  rolls back the order cancellation operation.    
  ```
  throw new Error('Tax provider unavailable');
  ```



## Constant Summary

| Constant | Description |
| --- | --- |
| [extensionPointAppCalculateTax](#extensionpointappcalculatetax): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sfcc.app.tax.calculate" | The extension point name sfcc.app.tax.calculate. |
| [extensionPointAppCancelTax](#extensionpointappcanceltax): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sfcc.app.tax.cancel" | The extension point name sfcc.app.tax.cancel. |
| [extensionPointAppCommitTax](#extensionpointappcommittax): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sfcc.app.tax.commit" | The extension point name sfcc.app.tax.commit. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [calculate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.TaxHooks.md#calculatelineitemctnr)([LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md)) | The function is called by extension point [extensionPointAppCalculateTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.TaxHooks.md#extensionpointappcalculatetax). |
| [cancel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.TaxHooks.md#cancelorder)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)) | The function is called by extension point [extensionPointAppCancelTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.TaxHooks.md#extensionpointappcanceltax) during OrderMgr.failOrder() or  OrderMgr.cancelOrder(). |
| [commit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.TaxHooks.md#commitorder)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)) | The function is called by extension point [extensionPointAppCommitTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.TaxHooks.md#extensionpointappcommittax) during order creation in the order  creation transaction. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### extensionPointAppCalculateTax

- extensionPointAppCalculateTax: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sfcc.app.tax.calculate"
  - : The extension point name sfcc.app.tax.calculate.


---

### extensionPointAppCancelTax

- extensionPointAppCancelTax: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sfcc.app.tax.cancel"
  - : The extension point name sfcc.app.tax.cancel.


---

### extensionPointAppCommitTax

- extensionPointAppCommitTax: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "sfcc.app.tax.commit"
  - : The extension point name sfcc.app.tax.commit.


---

## Method Details

### calculate(LineItemCtnr)
- calculate(lineItemCtnr: [LineItemCtnr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : The function is called by extension point [extensionPointAppCalculateTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.TaxHooks.md#extensionpointappcalculatetax). It calculates tax amounts for
      the basket line items during basket calculation. This hook fires on every basket operation (e.g., adding items,
      changing quantities, updating shipping), not only before order creation.
      
      
      **Note:** If the `dw.order.calculate` hook is overridden, the platform's automatic tax
      hook selection is bypassed. You must manually invoke this hook from within your custom
      `dw.order.calculate` implementation if you want to use Commerce App tax providers.
      
      
      
      
      **Error Handling:** Both returning a `Status.ERROR` and throwing an exception will
      prevent the basket calculation from completing successfully. The platform logs the error and halts the current
      basket operation. Since order creation requires a successful basket calculation, this also prevents orders from
      being created with incorrect tax amounts.
      
      
      
      
      **SCAPI Behavior:** When `ScapiHookExecutionEnabled` is disabled, SCAPI requests bypass
      this hook and use default platform tax calculation.
      
      
      
      
      **Sample Implementation:**
      
      
      
      
      ```
      function calculate(basket) {
          var TaxMgr = require('dw/order/TaxMgr');
          var Status = require('dw/system/Status');
          var HTTPClient = require('dw/net/HTTPClient');
      
          // 1. Extract shipping address and line items
          var shipment = basket.getDefaultShipment();
          var shippingAddress = shipment.getShippingAddress();
      
          // 2. Build request for external tax provider
          var taxRequest = {
              addresses: {
                  shipTo: {
                      line1: shippingAddress.getAddress1(),
                      city: shippingAddress.getCity(),
                      region: shippingAddress.getStateCode(),
                      country: shippingAddress.getCountryCode().getValue(),
                      postalCode: shippingAddress.getPostalCode()
                  }
              },
              lines: []
          };
      
          // Add product line items
          var pliIterator = basket.getProductLineItems().iterator();
          while (pliIterator.hasNext()) {
              var pli = pliIterator.next();
              taxRequest.lines.push({
                  itemCode: pli.getProductID(),
                  quantity: pli.getQuantityValue(),
                  amount: pli.getAdjustedPrice().getValue(),
                  taxCode: pli.getTaxClassID() // Product tax category
              });
          }
      
          // 3. Call external tax service
          var httpClient = new HTTPClient();
          httpClient.open('POST', 'https://api.taxprovider.com/calculate');
          httpClient.setRequestHeader('Authorization', 'Bearer ' + apiKey);
          httpClient.send(JSON.stringify(taxRequest));
      
          if (httpClient.statusCode !== 200) {
              return new Status(Status.ERROR, 'TAX_CALC_FAILED', 'Tax calculation failed: ' + httpClient.errorText);
          }
      
          var taxResponse = JSON.parse(httpClient.text);
      
          // 4. Apply tax amounts to basket line items using TaxMgr
          taxResponse.lines.forEach(function(line, index) {
              var pli = basket.getProductLineItems()[index];
              TaxMgr.setProductLineTax(pli, line.tax);
          });
      
          // Set shipping tax if applicable
          if (taxResponse.shippingTax) {
              TaxMgr.setShippingTax(shipment, taxResponse.shippingTax);
          }
      
          return new Status(Status.OK);
      }
      
      exports.calculate = calculate;
      ```
      
      
      
      **Common APIs used:** `dw.order.TaxMgr` (setProductLineTax, setShippingTax),
      dw.net.HTTPClient, `dw.order.LineItemCtnr` (getProductLineItems, getShipments),
      `dw.order.ProductLineItem` (getProductID, getTaxClassID), `dw.order.OrderAddress`
      (getAddress1, getCity, getStateCode).


    **Parameters:**
    - lineItemCtnr - the line item container (basket) for which tax should be calculated.

    **Returns:**
    - `Status.OK` or `null` for success; `Status.ERROR` to block the basket
              calculation with details about the failure. Throwing an exception will also block the basket calculation.



---

### cancel(Order)
- cancel(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : The function is called by extension point [extensionPointAppCancelTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.TaxHooks.md#extensionpointappcanceltax) during OrderMgr.failOrder() or
      OrderMgr.cancelOrder(). It notifies the Commerce App tax provider that the order has been cancelled or has
      failed, and that previously committed tax amounts should be voided or cancelled in the tax provider.
      
      
      **Error Handling:**
      
      
      
      - **Non-blocking error:**Return `Status.ERROR`. The platform logs the error as a  warning and continues with the order lifecycle. Use this when the tax provider is temporarily unavailable but the  order cancellation should still proceed.
      - **Blocking error:**Throw an exception. The platform logs the error and rolls back the order  lifecycle operation.
      
      
      
      **SCAPI Behavior:** When `ScapiHookExecutionEnabled` is disabled, SCAPI requests bypass
      this hook.
      
      
      
      
      **Sample Implementation:**
      
      
      
      
      ```
      function cancel(order) {
          var Status = require('dw/system/Status');
          var HTTPClient = require('dw/net/HTTPClient');
      
          // 1. Retrieve the external transaction ID stored during commit
          var taxProviderTransactionId = order.custom.taxProviderTransactionId;
      
          if (!taxProviderTransactionId) {
              // No transaction to cancel - tax was never committed
              return new Status(Status.OK);
          }
      
          // 2. Build void/cancel request for external tax provider
          var cancelRequest = {
              code: order.getOrderNo(),
              type: 'SalesInvoice'
          };
      
          // 3. Call external tax service to void/cancel the transaction
          var httpClient = new HTTPClient();
          httpClient.open('POST', 'https://api.taxprovider.com/transactions/' + taxProviderTransactionId + '/void');
          httpClient.setRequestHeader('Authorization', 'Bearer ' + apiKey);
          httpClient.send(JSON.stringify(cancelRequest));
      
          if (httpClient.statusCode !== 200 && httpClient.statusCode !== 204) {
              // Non-blocking error: log warning but allow order cancellation to proceed
              return new Status(Status.ERROR, 'TAX_CANCEL_FAILED',
                  'Failed to void tax transaction in provider, order cancellation will proceed. Error: ' + httpClient.errorText);
          }
      
          return new Status(Status.OK);
      }
      
      exports.cancel = cancel;
      ```
      
      
      
      **Common APIs used:** dw.net.HTTPClient, `dw.order.Order` (getOrderNo, custom
      attributes), dw.system.Status.


    **Parameters:**
    - order - the order that has been cancelled and for which tax should be voided.

    **Returns:**
    - `Status.OK` or `null` for success; `Status.ERROR` to log a warning
              without blocking the order cancellation. Throwing an exception will roll back the order cancellation
              operation.



---

### commit(Order)
- commit(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : The function is called by extension point [extensionPointAppCommitTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.TaxHooks.md#extensionpointappcommittax) during order creation in the order
      creation transaction. It notifies the Commerce App tax provider that the order has been successfully created and
      that tax amounts should be committed to the tax provider. The order is in `CREATED` status at this
      point (before being placed).
      
      
      **Error Handling:**
      
      
      
      - **Non-blocking error:**Return `Status.ERROR`. The platform logs the error as a  warning and continues with the order lifecycle. Use this when the tax provider is temporarily unavailable but the  order should still be created.
      - **Blocking error:**Throw an exception. The platform logs the error and rolls back the order  lifecycle operation, preventing the order from being created.
      
      
      
      **SCAPI Behavior:** When `ScapiHookExecutionEnabled` is disabled, SCAPI requests bypass
      this hook.
      
      
      
      
      **Sample Implementation:**
      
      
      
      
      ```
      function commit(order) {
          var Transaction = require('dw/system/Transaction');
          var Status = require('dw/system/Status');
          var HTTPClient = require('dw/net/HTTPClient');
      
          // 1. Build commit request for external tax provider
          var commitRequest = {
              code: order.getOrderNo(), // Use order number as unique transaction ID
              type: 'SalesInvoice',
              companyCode: 'DEFAULT',
              date: order.getCreationDate(),
              customerCode: order.getCustomerNo(),
              addresses: {
                  shipTo: {
                      line1: order.getDefaultShipment().getShippingAddress().getAddress1(),
                      city: order.getDefaultShipment().getShippingAddress().getCity(),
                      region: order.getDefaultShipment().getShippingAddress().getStateCode(),
                      country: order.getDefaultShipment().getShippingAddress().getCountryCode().getValue(),
                      postalCode: order.getDefaultShipment().getShippingAddress().getPostalCode()
                  }
              },
              lines: [],
              commit: true // Tell provider to commit the transaction
          };
      
          // Add order line items
          var pliIterator = order.getProductLineItems().iterator();
          while (pliIterator.hasNext()) {
              var pli = pliIterator.next();
              commitRequest.lines.push({
                  itemCode: pli.getProductID(),
                  quantity: pli.getQuantityValue(),
                  amount: pli.getAdjustedPrice().getValue(),
                  tax: pli.getAdjustedTax().getValue()
              });
          }
      
          // 2. Call external tax service to commit transaction
          var httpClient = new HTTPClient();
          httpClient.open('POST', 'https://api.taxprovider.com/transactions');
          httpClient.setRequestHeader('Authorization', 'Bearer ' + apiKey);
          httpClient.send(JSON.stringify(commitRequest));
      
          if (httpClient.statusCode !== 200 && httpClient.statusCode !== 201) {
              // Non-blocking error: log warning but allow order to proceed
              return new Status(Status.ERROR, 'TAX_COMMIT_FAILED',
                  'Failed to commit tax to provider, order will proceed. Error: ' + httpClient.errorText);
          }
      
          var commitResponse = JSON.parse(httpClient.text);
      
          // 3. Store external transaction ID in order custom attribute for later reference (cancel/refund)
          Transaction.wrap(function() {
              order.custom.taxProviderTransactionId = commitResponse.id;
          });
      
          return new Status(Status.OK);
      }
      
      exports.commit = commit;
      ```
      
      
      
      **Common APIs used:** dw.system.Transaction, dw.net.HTTPClient, `dw.order.Order`
      (getOrderNo, getProductLineItems, getDefaultShipment, custom attributes), `dw.order.ProductLineItem`
      (getAdjustedTax).


    **Parameters:**
    - order - the order that has been created and for which tax should be committed.

    **Returns:**
    - `Status.OK` or `null` for success; `Status.ERROR` to log a warning
              without blocking the order. Throwing an exception will roll back the order creation.



---


