---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aaea9d3872d4a8b205ce5e23b0debe7ca7db23181a3a3727a7300c9d422a234f
title: Product Selling Period Definition in EPC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_product_selling_period_definition_in_epc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_product_selling_period_definition_in_epc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79b954d71a73cbd18992f20a99dc8f84c45424e59a3948d7cdaa3ce502de6383
description: You set the product selling period fields in the product dialog or in the General Properties facet for products in Vlocity Product Console. This sets when products are available for sale to customers.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Product Selling Period Definition in EPC

You set the product selling period fields in the product dialog or in the **General Properties** facet for products in **Vlocity Product Console**. This sets when products are available for sale to customers.

![Product selling period fields in the product dialog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/comms_product_selling_one.png)

![selling period fields in the product dialog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/comms_product_selling_two.png)

You can specify a date and time for each field. If no time is specified, it defaults to 12:00 AM. Alternatively, you can leave the date or time blank, implying that the product is available indefinitely. However, the following rule must always hold true:

SellingStartDate <= FulfillmentStartDate <= SellingEndDate <= EndOfLifeDate

The Product Console validates all entered dates and times using this rule and will not allow you to save products until the dates are set correctly.

When a product is used in bundles, administrators must ensure that the selling periods of parent and child products are consistent. Specifically:

- Child Product's Selling End Date cannot be past the Parent Product's Selling End Date.
- If the Parent Product's Selling End Date has passed and the Child Product's Selling End Date is not configured, this configuration is not recommended and may result in unexpected behavior.

To assist administrators in managing these relationships, the Vlocity Product Console displays the Selling Period dates in the Product Structure facet. After you make changes to the product selling period fields, you must update the product hierarchy data in the platform cache by running [Product Hierarchy Maintenance](https://help.salesforce.com/s/articleView?id=ind.comms_product_hierarchy_maintenance.htm&type=5&language=en_US), [Clear Managed Platform Cache](https://help.salesforce.com/s/articleView?id=ind.comms_clear_managed_platform_cache.htm&type=5&language=en_US), and [Refresh Pricebook](https://help.salesforce.com/s/articleView?id=ind.comms_refresh_pricebook.htm&type=5&language=en_US) in this sequence

![The ​Selling Period​ dates in the ​Product Structure​​ facet of the Product Console](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/comms_product_selling_three.png)

In the Vlocity Product Console, you can use the **Find References** button to find references to a given product in active promotions, product bundles, assets, quote line items, order line items and opportunity line items. This button assists administrators in determining the effect of changing product selling period and end of life dates. For more information, see [Finding Product References in the Shared Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_product_references_in_epc.htm&release=264.0.0&type=5 "Use the Find References button in Vlocity Product Console to find references to a given product in active promotions, product bundles, assets, quote line items, order line items, and opportunity line items. This button assists you with determining the effect of changing product selling period and end of life dates.").

![Salesforce Industries Communications, Media, and Energy logo](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/comms_prodcut_selling_four.png) This topic pertains to ​Salesforce Industries Communications, Media, and Energy Fall '18 and later.