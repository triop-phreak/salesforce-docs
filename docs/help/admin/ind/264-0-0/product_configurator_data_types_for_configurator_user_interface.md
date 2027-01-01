---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99917cad7c2cffac6ce8c1328cb299a1e82b4cc55bd16f471e164b898899876e
title: Data Types for Configurator User Interface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_data_types_for_configurator_user_interface.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_data_types_for_configurator_user_interface.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd85dc24c1f54c08b5e3a0da2a110ed17a59b74961d5f72197fbc7c3e29ca747
description: The Apex classes contain data accessible through the user interface. The Configurator’s Data Manager acts as the primary user interface component that exports data to other components. As a third-party user you can pass the data into your own user interface component without the need for separate queries to fetch data.
products:
  - Revenue Cloud
release: "264"
---
# Data Types for Configurator User Interface

The Apex classes contain data accessible through the user interface. The Configurator’s Data Manager acts as the primary user interface component that exports data to other components. As a third-party user you can pass the data into your own user interface component without the need for separate queries to fetch data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

The effective method to interact with the user interface is to import data through the Flow user interface properties that the Data Manager exports.

The effective way to modify quantities, attribute values, product options, and other state changes is to trigger LMS events for any updates your user interface component makes.

The Data Manager simplifies data management in your user interface component. It constantly updates and sends the latest information whenever changes occur. This creates a seamless flow where you don't need to actively listen for updates. Instead, you can simply import or watch the data directly from the flow properties.

The Configurator User Interface Data Manager exports the following Apex data types. This data is readily available for use by third-party configurators in the user interface, eliminating the need for them to query the data separately.

## Apex Data Type: ProductConfig\_\_Product

ProductConfig\_\_Product  
| Field Name | Type |
| --- | --- |
| id | String |
| quantity | Double |
| isConfigurable | Boolean |
| isActive | Boolean |
| quantityReadOnly | Boolean |
| isAssetizable | Boolean |
| isQuantityEditable | Boolean |
| isSelected | Boolean |
| isPersisted | Boolean |
| isHidden | Boolean |
| disabled | Boolean |
| isSoldOnlyWithOtherProds | Boolean |
| name | String |
| nodeType | String |
| productCode | String |
| productType | String |
| productComponentGroups | List<OptionGroup> |
| attributeCategories | List<AttributeCategory> |
| productKey | List<String> |
| additionalFields | Map<String, Object> |
| prices | List<Price> |
| productClassification | ProductClassification |
| productSellingModelOptions | List<ProductSellingModelOption> |
| qualificationContext | QualificationContext |
| minOptions | Integer |
| maxOptions | Integer |
| sequence | Integer |

## Apex Data Type: ProductConfig\_\_Attribute

ProductConfig\_\_Attribute  
| Field Name | Type |
| --- | --- |
| id | String |
| name | String |
| label | String |
| attributeCategoryId | String |
| attributeNameOverride | String |
| code | String |
| dataType | String |
| defaultValue | String |
| description | String |
| productKey | List<String> |
| isCloneable | Boolean |
| isConfigurable | Boolean |
| isHidden | Boolean |
| isPriceImpacting | Boolean |
| isReadOnly | Boolean |
| isRequired | Boolean |
| assetAttributeValue | String |
| attributeValue | String |
| attributeKey | String |
| attributePicklistValue | String |
| businessObjectType | String |

## Apex Data Type: ProductConfig\_\_AttributeCategory

ProductConfig\_\_AttributeCategory  
| Field Name | Type |
| --- | --- |
| code | String |
| id | String |
| name | String |
| attributes | List<Attribute> |

## Apex Data Type: ProductConfig\_\_ConfiguratorContext

ProductConfig\_\_ConfiguratorContext  
| Field Name | Type |
| --- | --- |
| transactionLineId | String |
| parentName | String |
| origin | String |
| transactionId | String |
| addedNodes | List<SalesTransactionItem> |

## Apex Data Type: ProductConfig\_\_Message

ProductConfig\_\_Message  
| Field Name | Type |
| --- | --- |
| text | String |
| type | String |

## Apex Data Type: ProductConfig\_\_NavigationInfo

ProductConfig\_\_NavigationInfo  
| Field Name | Type |
| --- | --- |
| index | Integer |
| name | String |
| productKey | List<String> |

## Apex Data Type: ProductConfig\_\_OptionGroup

ProductConfig\_\_OptionGroup  
| Field Name | Type |
| --- | --- |
| id | String |
| name | String |
| minOptions | Integer |
| maxOptions | Integer |
| sequence | Integer |
| components | List<Product> |
| productKey | List<String> |
| classifications | List<ProductClassification> |
| parentProductId | String |
| pricebookId | String |
| parentProductName | String |

## Apex Data Type: ProductConfig\_\_Price

ProductConfig\_\_Price  
| Field Name | Type |
| --- | --- |
| pricebookEntryId | String |
| pricebookId | String |
| unitPrice | Double |
| pricingModel | PricingModel |

## Apex Data Type: ProductConfig\_\_PricingModel

ProductConfig\_\_PricingModel  
| Field Name | Type |
| --- | --- |
| id | String |
| name | String |
| pricingModelType | String |

## Apex Data Type: ProductConfig\_\_PricingSummary

ProductConfig\_\_PricingSummary  
| Field Name | Type |
| --- | --- |
| id | String |
| name | String |
| sequence | Integer |
| quantity | Double |
| hasErrors | Boolean |
| productRelatedComponentId | String |
| productKey | List<String> |
| prices | List<SummaryPrice> |
| transactionLineAttributes | List<Attribute> |
| transactionLineGroups | List<OptionGroup> |

## Apex Data Type: ProductConfig\_\_ProductClassification

ProductConfig\_\_ProductClassification  
| Field Name | Type |
| --- | --- |
| id | String |

## Apex Data Type: ProductConfig\_\_ProductSellingModel

ProductConfig\_\_ProductSellingModel  
| Field Name | Type |
| --- | --- |
| id | String |
| name | String |
| sellingModelType | String |
| status | String |

## Apex Data Type: ProductConfig\_\_ProductSellingModelOption

ProductConfig\_\_ProductSellingModelOption  
| Field Name | Type |
| --- | --- |
| id | String |
| productId | String |
| productSellingModelId | String |
| productSellingModel | ProductSellingModel |

## Apex Data Type: ProductConfig\_\_QualificationContext

ProductConfig\_\_QualificationContext  
| Field Name | Type |
| --- | --- |
| reason | String |
| isQualified | Boolean |

## Apex Data Type: ProductConfig\_\_SalesTransactionItem

ProductConfig\_\_SalesTransactionItem  
| Field Name | Type |
| --- | --- |
| id | String |
| salesTransactionItemSource | String |
| pricebookEntry | String |
| productSellingModel | String |
| sellingModelType | String |
| subscriptionTerm | Integer |
| pricingTermUnit | String |
| unitPrice | Double |
| quantity | Double |
| product | String |
| productCode | String |
| productName | String |
| productBasedOn | String |
| businessObjectType | String |

## Apex Data Type: ProductConfig\_\_SummaryPrice

ProductConfig\_\_SummaryPrice  
| Field Name | Type |
| --- | --- |
| netAmount | Double |
| netUnitPrice | Double |
| isInclusive | Boolean |
| pricingTermUnit | String |

## Apex Data Type: ProductConfig\_\_TransactionRecord

ProductConfig\_\_TransactionRecord  
| Field Name | Type |
| --- | --- |
| parentId | String |
| parentName | String |
| origin | String |
| pricingTermUnit | String |