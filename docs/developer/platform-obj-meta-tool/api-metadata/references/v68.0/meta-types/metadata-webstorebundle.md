---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 521179835f2bf01448fe508f5a54ebf466a095687e7de57f891b7cad714d0331
title: WebStoreBundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-webstorebundle.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-webstorebundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7fda5f3c8e5c3a112e3e502ec2bd5c5efc3f47f841f3c03ee098dc50731769fc
products:
  - Salesforce Platform
---
# WebStoreBundle

For internal use only.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

WebStoreBundle components are stored in the **webStoreBundles** directory. Files use the **.webStoreBundle** file extension.

## Fields

### autoFacetingEnabled

- **Type:** boolean
- **Required:** No

### cartToOrderAutoCustomFieldMapping

- **Type:** boolean
- **Required:** No

### commerceEinsteinActivitiesTracked

- **Type:** boolean
- **Required:** No

### commerceEinsteinDeployed

- **Type:** boolean
- **Required:** No

### country

- **Type:** CountryIsoCode (enumeration of type string)
- **Required:** No

### defaultCurrency

- **Type:** string
- **Required:** No

### defaultLanguage

- **Type:** string
- **Required:** No

### defaultTaxLocaleType

- **Type:** TaxLocaleType (enumeration of type string)
- **Required:** Yes

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### guestBrowsingEnabled

- **Type:** boolean
- **Required:** No

### guestCartTimeToLive

- **Type:** int
- **Required:** No

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### orderLifeCycleType

- **Type:** OrderLifeCycleType (enumeration of type string)
- **Required:** No

### pricingStrategy

- **Type:** PricingStrategy (enumeration of type string)
- **Required:** Yes

### productGrouping

- **Type:** ProductGrouping (enumeration of type string)
- **Required:** No

### skipAdditionalEntitlementCheckForSearch

- **Type:** boolean
- **Required:** No

### skuDetectionEnabled

- **Type:** boolean
- **Required:** No

### storeName

- **Type:** string
- **Required:** No

### supportedCurrencies

- **Type:** string
- **Required:** No

### supportedLanguages

- **Type:** string
- **Required:** No

### supportedShipToCountries

- **Type:** string
- **Required:** No

### type

- **Type:** WebStoreType (enumeration of type string)
- **Required:** Yes

