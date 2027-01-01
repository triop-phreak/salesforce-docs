---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af25ebe20fd118b00f9bd71dca911b9c40085352810d1bb6be00536dc2d9c7b8
title: Create a Customized Implementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_create_a_customized_implementation_658040.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_create_a_customized_implementation_658040.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f33b2d1a96358b778ed22faf7b7031d12e6b5a3a71149244a105689b54781e54
description: You can create an entirely new implementation or edit an existing implementation. In the following example, the ExtendedProductValidationImplementation implements the ProductValidationInterface.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Customized Implementation

You can create an entirely new implementation or edit an existing implementation. In the following example, the ExtendedProductValidationImplementation implements the ProductValidationInterface.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Example: ExtendedProductValidationImplementation

```
public abstract class ExtendedProductValidationImplementation implements GlobalInterfaces.ProductValidationInterface {
   public static void validateLineItems(List < ItemWrapper > itemsList) {
   String nameSpace = ApplicationUtilities.getNameSpacePrefix();
   /*
   * Run the default product validation
   */
   DefaultProductValidationImplementation.validateLineItems(itemsList);
   /*
   *  Can I save them money by suggesting a package or a discount?
   */
   Integer counter = 0;
   for (ItemWrapper item: itemsList) {
      String namedLineNumber = nameSpace + 'LineNumber__c';
      String lineNumValue = String.valueOf(item.itemSObject.get(namedLineNumber));
      if (lineNumValue.indexOf('.') == -1) {
      counter++;
      }
   }
   if (counter > 4) {
      itemsList[0].errors.add('You should consider a package if there are more that 4 items in the cart');
   }
   for (ItemWrapper item: itemsList) {
      Decimal qty = (Decimal) item.itemSObject.get('Quantity');
      if (qty > 5 && qty < 10) {
      item.errors.add('This week only, promotional volume discount if you buy 10');
      }
   }
   }
}
```