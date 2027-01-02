---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ccda004c60371dd43c4a85b4a6316eef346f606924113c8f56b22bd5a0585e8
title: CartExtension.CartTestUtil
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/cartextension/CartTestUtil.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartTestUtil.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7884cc7c015687447840beb60e68e243e5b27d135a5918e1d9cf175128810caa
products:
  - B2B Commerce
---
# CartExtension.CartTestUtil

`ISTEST`

A utility class that can be only used when writing Apex tests. It allows you to get a [CartExtension.Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.md) Apex object, similar to the one that would be sent by the extensibility framework.

## Fields

### Name of the records created by the `createCart()` method.

- `global ACCOUNT_NAME` → `String`
- `global CARTITEM_NAME` → `String`
- `global CART_NAME` → `String`
- `global DELIVERYGROUP_NAME` → `String`
- `global WEBSTORE_NAME` → `String`

---

## Methods

### `global static Cart getCart(ID cartRecordId)`

Allows you to retrieve a [CartExtension.Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.md) Apex object from a WebCart record ID.

#### Parameters

| Param          | Description                                                                        |
| -------------- | ---------------------------------------------------------------------------------- |
| `cartRecordId` | ID of the WebCart record to load as a [CartExtension.Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.md) Apex object. |

#### Returns

| Type   | Description                     |
| ------ | ------------------------------- |
| `Cart` | [CartExtension.Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.md) |

#### Example

```apex
static void testMyCustomCalculator() {
    // Given
    final String accountName = 'My Test Account';
    final String webStoreName = 'My Test WebStore';
    final String cartName = 'My Test Cart';
    final Id personAccountRecordTypeId = Schema.SObjectType.Account.getRecordTypeInfosByDeveloperName().get('PersonAccount').getRecordTypeId();
    Schema.Account testAccount = new Schema.Account(LastName=accountName, RecordTypeId=personAccountRecordTypeId);
    insert testAccount;
    Schema.WebStore testWebStore = new Schema.WebStore(Name=webStoreName);
    insert testWebStore;
    Schema.Account account = [SELECT Id FROM Account WHERE id=:testAccount.Id LIMIT 1];
    Schema.WebStore webStore = [SELECT Id FROM WebStore WHERE id=:testWebStore.Id LIMIT 1];
    Schema.WebCart testCart = new WebCart(Name=cartName, WebStoreId=webStore.Id, AccountId=account.Id);
    insert testCart;
    Schema.WebCart cart = [SELECT Id FROM WebCart WHERE Name=:cartName LIMIT 1];
    CartExtension.Cart cartObject = CartExtension.CartTestUtil.getCart(cart.Id);
    CartExtension.CartCalculateCalculatorRequest request = new CartExtension.CartCalculateCalculatorRequest(cartObject);
    MyCustomCalculator calculator = new MyCustomCalculator();
    // When
    Test.startTest();
    calculator.calculate(request);
    Test.stopTest();
    // Then
    // some assertions
}
```

### `global static Cart createCart()`

Creates the necessary Account, WebStore (type B2B), WebCart, CartDeliveryGroup, and CartItem records and returns the corresponding [CartExtension.Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.md) Apex object.

#### Returns

| Type   | Description                     |
| ------ | ------------------------------- |
| `Cart` | [CartExtension.Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.md) |

#### Example

```apex
static void testMyCustomCalculator() {
    // Given
    CartExtension.Cart cartObject = CartExtension.CartTestUtil.createCart();
    CartExtension.CartCalculateCalculatorRequest request = new CartExtension.CartCalculateCalculatorRequest(cartObject);
    MyCustomCalculator calculator = new MyCustomCalculator();
    // When
    Test.startTest();
    calculator.calculate(request);
    Test.stopTest();
    // Then
    // some assertions
}
```

### `global static Cart createCart(WebStoreTypeEnum webStoreType)`

Creates the necessary Account, WebStore, WebCart, CartDeliveryGroup, and CartItem records and returns the corresponding [CartExtension.Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.md) Apex object.

#### Parameters

| Param          | Description                                       |
| -------------- | ------------------------------------------------- |
| `webStoreType` | type of the WebStore the cart will be created for |

#### Returns

| Type   | Description                     |
| ------ | ------------------------------- |
| `Cart` | [CartExtension.Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.md) |

#### Example

```apex
static void testMyCustomCalculator() {
    // Given
    CartExtension.Cart cartObject = CartExtension.CartTestUtil.createCart(CartExtension.WebStoreTypeEnum.B2C);
    CartExtension.CartCalculateCalculatorRequest request = new CartExtension.CartCalculateCalculatorRequest(cartObject);
    MyCustomCalculator calculator = new MyCustomCalculator();
    // When
    Test.startTest();
    calculator.calculate(request);
    Test.stopTest();
    // Then
    // some assertions
}
```

---
