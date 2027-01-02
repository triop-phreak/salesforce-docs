---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4552154bcd44aa05e8626c4fbee8fd2ac737ccbeaf6e1b36349a022e5b9d1a2a
title: Application Form Seller Item Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/requests/connect-requests-application-form-seller-item-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-application-form-seller-item-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6efc0390cd03e31471483aa1523f337ebdb0e0de445be9e66e0d7e49fc41c01f
products:
  - Industry Solutions
---

# Application Form Seller Item Input

Input representation of the application form seller item.

## Properties

| Name                            | Type                                                                             | Description                                                                                               | Required or Optional | Available Version |
| ------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `builtUpArea`                   | Integer                                                                          | Built-up area of the property.                                                                            | Optional             | 61.0              |
| `builtUpArea​Unit`              | String                                                                           | Unit of measure for the built up area.                                                                    | Optional             | 61.0              |
| `construction​Stage`            | String                                                                           | Construction stage of the property.                                                                       | Optional             | 61.0              |
| `currencyIsoCode`               | String                                                                           | If multiple currencies are enabled, this field contains the currency ISO code associated with the record. | Optional             | 61.0              |
| `customFields`                  | [Custom Fields Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-digital-lending-custom-fields-input.md)[] | Custom fields related to the application form seller item.                                                | Optional             | 61.0              |
| `engineNumber`                  | String                                                                           | Engine number of the vehicle.                                                                             | Optional             | 61.0              |
| `intendedUse`                   | String                                                                           | Intention or purpose of use for a seller item related to an application form.                             | Optional             | 61.0              |
| `itemCondition`                 | String                                                                           | Condition of a seller item related to an application form.                                                | Optional             | 61.0              |
| `make`                          | String                                                                           | Make of the seller item.                                                                                  | Optional             | 61.0              |
| `mileage`                       | Integer                                                                          | Mileage of the seller item.                                                                               | Optional             | 61.0              |
| `model`                         | String                                                                           | Model of the seller iteml.                                                                                | Optional             | 61.0              |
| `partyFinancial​AssetId`        | String                                                                           | Details about the financial asset owned by an individual or account.                                      | Optional             | 61.0              |
| `price`                         | Double                                                                           | Price of the product.                                                                                     | Optional             | 61.0              |
| `propertyAddress`               | [Address Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-application-form-address-input.md)              | Address of the property.                                                                                  | Optional             | 61.0              |
| `propertyAge`                   | Double                                                                           | Age of the property.                                                                                      | Optional             | 61.0              |
| `propertyUnit​Identifier`       | String                                                                           | Unit identifier of the property.                                                                          | Optional             | 61.0              |
| `recordTypeId`                  | String                                                                           | ID of the record type assigned to this object.                                                            | Optional             | 61.0              |
| `reference​ObjectId`            | String                                                                           | Product that the applicant has shown interest in buying. For example, a home or vehicle.                  | Optional             | 61.0              |
| `scheduled​DeliveryDate`        | String                                                                           | Delivery date of the product to the applicant.                                                            | Optional             | 61.0              |
| `sellerId`                      | String                                                                           | Account ID of the vendor who is selling the asset. This is also the beneficiary.                          | Optional             | 61.0              |
| `trim`                          | String                                                                           | Trim type of the seller item.                                                                             | Optional             | 61.0              |
| `type`                          | String                                                                           | Type of product.                                                                                          | Optional             | 61.0              |
| `vehicle​Identification​Number` | String                                                                           | Unique identifier for the vehicle.                                                                        | Optional             | 61.0              |
| `vehicle​Registration​Number`   | String                                                                           | Registration number of the vehicle.                                                                       | Optional             | 61.0              |
| `year`                          | Integer                                                                          | Manufacture date of the seller item.                                                                      | Optional             | 61.0              |
