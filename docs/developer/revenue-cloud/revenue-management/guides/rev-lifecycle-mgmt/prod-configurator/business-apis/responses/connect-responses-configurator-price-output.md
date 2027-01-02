---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a417fb82d1d3a06136477bde61ebd5a9da58e60c42a8eca895849f9479bd3b61
title: Configurator Price
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/responses/connect-responses-configurator-price-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-configurator-price-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7080a81baf1c77d2ffce29695b5d348eb78179e64a51f5f982a2b81ea1b06eb
products:
  - Revenue Cloud
---

# Configurator Price

Output representation of the pricing details in a product configuration.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`currency​IsoCode`|String|Currency ISO code of the price book entry.|Small, 60.0|60.0|
|`effective​From`|String|Date from when the price book entry is effective.|Small, 60.0|60.0|
|`effective​To`|String|Date until when the price book entry is effective.|Small, 60.0|60.0|
|`isDefault`|Boolean|Indicates if this price book entry is the default pricing model (`true`) or not (`false`).|Small, 60.0|60.0|
|`is​Selected`|Boolean|Indicates if this price book entry is selected (`true`) or not (`false`).|Small, 60.0|60.0|
|`pricebook​EntryId`|String|ID of the price book entry.|Small, 60.0|60.0|
|`pricebookId`|String|Pricebook2 ID of the price book entry.|Small, 60.0|60.0|
|`pricing​Model`|[Configurator Pricing Model](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-configurator-pricing-model-output.md)[]|Pricing model details of the price book entry.|Small, 60.0|60.0|
|`unitPrice`|Double|Unit price of the price book entry.|Small, 60.0|60.0|

