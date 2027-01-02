---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 816d5285369bb7b4b2a200c0d2ebcd8895d1e3e92375d04da63709beede504c5
title: Configurator Price
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-configurator-price-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-configurator-price-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 613da3565c49d01d3eb694039b90ab2253de6bde0368998cbe9c0e5da556ba6b
products:
  - Industry Solutions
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
|`pricing​Model`|[Configurator Pricing Model](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-configurator-pricing-model-output.md)[]|Pricing model details of the price book entry.|Small, 60.0|60.0|
|`unitPrice`|Double|Unit price of the price book entry.|Small, 60.0|60.0|

