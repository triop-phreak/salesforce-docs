---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7905e56168b9a4ca7e7e717498896da0b8b74d8e2614db05db29f1857f9f5fcd
title: New and Changed Objects for Consumer Sales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_comms_new_and_changed_objects_for_consumer_sales.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_new_and_changed_objects_for_consumer_sales.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e96db3e10fc2a4778133069832fb08df4def21ec77b3c64a9eb6f86c49477f3
description: Do more with the new and updated Consumer Sales objects.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New and Changed Objects for Consumer Sales

Do more with the new and updated Consumer Sales objects.

Stores the attributes associated with a cart item

Use the new CartItemAttribute object.

Stores the relationship between the cart items

Use the new CartItemRelationship object.

Specify the type of the ‌web cart.

Use the Type field on the existing WebCart object.

Stores the pricebook, calculation status, and the transaction status of a web cart

Use the new Pricebook2Id, CalculationStatus, and ValidationResult fields on the existing WebCart object.

Stores the information of an item in a web cart

Use the ProductSellingModel, PeriodBoundary, PeriodBoundaryDay, PeriodBoundaryStartMonth, SubscriptionTerm, PricingTermCount, PricebookEntry, BillingFrequency, ProrationPolicy, StartDate, and EndDate fields on the existing CartItem object.

Stores the discount percentage, amount, pricing execution, and the type of configuration warnings for a cart item

Use the new DiscountPercentage, DiscountAmount, PriceWaterfallIdentifier, and ValidationResult fields on the existing CartItem object.

Stores the record associated with ‌‌errors that occurred during the processing of a request

Use the PrimaryRecord2Id and RelatedRecord2Id fields on the existing RevenueTransactionErrorLog object.

#### See Also

- [Salesforce Developer Guide: _Consumer Sales Standard Objects_](https://developer.salesforce.com/docs/atlas.en-us.comms_developer_guide.meta/comms_developer_guide/consumer_sales_std_objects_parent.htm.htm)
- [Salesforce Developer Guide: _Consumer Sales Fields on Standard Objects_](https://developer.salesforce.com/docs/atlas.en-us.comms_developer_guide.meta/comms_developer_guide/consumer_sales_fields_on_std_objects_parent.htm)