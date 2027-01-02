---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a87e6cbcc9a132d718542730e137808aa40dc35823e1fbe8383d7af6bb40de42
title: abstract CartExtension.SplitShipmentServiceMock
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/cartextension/SplitShipmentServiceMock.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/SplitShipmentServiceMock.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5dbccaa7aad362c6e402555f9d1d4474f6f49a1b4080a059912b9069de07ea3
products:
  - B2B Commerce
---
# abstract CartExtension.SplitShipmentServiceMock

Mock executor for Split Shipment Service. Should only be used for tests.

## Constructors

### `global SplitShipmentServiceMock()`

---

## Methods

### `global void arrangeItems(ItemArrangementRequest request)`

This method should be overridden to mock the default Split Shipment Service.

#### Parameters

| Param     | Description |
| --------- | ----------- |
| `request` |             |

**IsTest** global class SplitShipmentUnitTest {

**IsTest** public static void splitShipmentApexThatCallsSuperShouldInvokeDefaultSplitShipmentService() { // Arrange MockDefaultSplitShipmentService mockService = new MockDefaultSplitShipmentService(); SplitShipmentCallsSuper splitShipmentService = new SplitShipmentCallsSuper(mockService); CartExtension.Cart cart = CartExtension.CartTestUtil.createCart(); CartExtension.ItemArrange itemArrange = new CartExtension.ItemArrange.Builder() .withProductId('01txx0000006iP2AAI') .withQuantity(Decimal.valueOf(5)) .withCartItemId(cart.getCartItems().get(0).getId()) .withDeliveryGroupId(cart.getCartItems().get(0).getCartDeliveryGroup().getId()) .withDeliveryGroupName(DELIVERY_GROUP1_NAME) .withDeliverToCity('Foxboro') .withDeliverToCountry('USA') .withDeliverFromFirstName('Tom') .withDeliverFromLastName('Brady') .withDeliverToName('Bill Belichick') .withDeliverToPostalCode('02035') .withDeliverToState('MA') .withDeliverToStreet('2 Patriot Place') .withDeliverToCompanyName('New England Patriots') .withDeliveryAddressId('8lW456789012679AAA') .build(); List&lt;CartExtension.ItemArrange&gt; itemArrangeList = new List&lt;CartExtension.ItemArrange&gt;(); itemArrangeList.add(itemArrange); CartExtension.ItemArrangementRequest request = new CartExtension.ItemArrangementRequest.Builder() .withCart(cart) .withItemArrangeList(itemArrangeList) .build(); // Act splitShipmentService.arrangeItems(request); // Assert Assert.isTrue(cart.getName().contains('Default Split Shipment Service was invoked')); } global class MockDefaultSplitShipmentService extends CartExtension.SplitShipmentServiceMock { global override void arrangeItems(CartExtension.ItemArrangementRequest request) { CartExtension.Cart cart = request.getCart(); cart.setName(cart.getName() + ', ' + 'Default Split Shipment Service was invoked'); } } }

#### Example

```apex
global class SplitShipmentCallsSuper extends CartExtension.SplitShipmentService {
		global SplitShipmentCallsSuper() {}
		global SplitShipmentCallsSuper(final CartExtension.SplitShipmentServiceMock mockService) {
  		super(mockService);
		}
		public override void arrangeItems(CartExtension.ItemArrangementRequest request) {
  		super.arrangeItems(request);
		}
}
```

---
