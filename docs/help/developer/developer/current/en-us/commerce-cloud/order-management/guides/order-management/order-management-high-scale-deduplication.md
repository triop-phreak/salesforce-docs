---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac45fd54939b02303199de11233f194eb52e315e0f773c15fb27276812cb08e9
title: High-Scale Orders and Deduplication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/order-management/guides/order-management/order-management-high-scale-deduplication.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-high-scale-deduplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b46e945b3530399ee75918ba6d44a109d6e14b145b2e254870d19e028763bc54
products:
  - Salesforce Order Management
---

# High-Scale Orders and Deduplication

High-Scale Orders uses the Pending Order Summaries REST API to create summaries from order summary graphs. Entities included in the request parameter aren't subject to deduplication rules.

If a request has entity details in the PurchaseSupportDetails section, the Pending Order Summaries REST API uses deduplication logic to determine whether to update an existing record or create a record. Duplicate entities within the request that aren't in the database won't be deduplicated.

Sending orders with inaccurate or outdated data can cause problems that are hard to fix later. Before sending orders to Salesforce Order Management, upload new information for Account, Contact, Product2, PricebookEntry, Promotion, WebStore, SalesChannel, and OrderDeliveryMethod.

This table lists the Pending Order Summaries REST API entities and their corresponding deduplication logic.

|Entity|Deduplication Logic|
|------|-------------------|
|Account, Person Account, Contact|<ul><li>When you create Account, Person Account, and Contact [Duplicate Rules](https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_map_of_reference.htm&type=5) and [Matching Rules](https://help.salesforce.com/s/articleView?id=sales.matching_rule_map_of_reference.htm&type=5), the API calls these rules to find duplicates. For Contact, an AccountId is required to use duplication rules.</li><li>For Person Account, [Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person.htm&type=5) must be enabled.</li></ul>|
|Pricebook2|Only Standard Price Book lookup is supported. If a Pricebook2 node is included in the request, the Standard Price Book ID is queried and used.|
|Product2|Deduplication is based on ProductCode. If an existing Product2 with the same ProductCode is found, it’s used.|
|PricebookEntry|<ul><li>For a single currency Salesforce org, deduplication is based on Pricebook2Id and Product2Id.</li><li>For a multicurrency Salesforce org, deduplication is based on Pricebook2Id, Product2Id, and CurrencyIsoCode. If you don’t specify the CurrencyIsoCode, the default CurrencyIsoCode is used.</li></ul>|
|SalesChannel|Deduplication is based on the SalesChannelName field.|
|Promotion|Deduplication is based on the Name field.|
|WebStore|Deduplication is based on the ExternalReference field.|
|OrderDeliveryMethod|Deduplication is based on the ReferenceNumber field.|

**See Also**  


-   [Pending Order Summaries](https://developer.salesforce.com/docs/atlas.en-us.242.0.chatterapi.meta/chatterapi/connect_resources_sfom_pending_order_summaries.htm)
-   [High-Scale Orders](https://help.salesforce.com/s/articleView?id=commerce.om_high_scale_overview.htm&type=5)

