---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5936ef0507bd31695c1dbcb659b463d37b9d6471eae76f53b4e64fc30ca6c99
title: Application Form Seller Item Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/responses/connect-responses-application-form-seller-item-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-application-form-seller-item-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75df6609190ab4d84d99145f04624672bb6ca6b93c95767889f446492c7e039e
products:
  - Industry Solutions
---

# Application Form Seller Item Result

Output representation of the application form seller item result.

| Property Name                   | Type                                                                                | Description                                                                                               | Filter Group and Version | Available Version |
| ------------------------------- | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `builtUpArea`                   | Integer                                                                             | Built-up area of the property.                                                                            | Small, 61.0              | 61.0              |
| `builtUpAreaUnit`               | String                                                                              | Unit of measure for the built up area.                                                                    | Small, 61.0              | 61.0              |
| `construction​Stage`            | String                                                                              | Construction stage of the property.                                                                       | Small, 61.0              | 61.0              |
| `currencyIsoCode`               | String                                                                              | If multiple currencies are enabled, this field contains the currency ISO code associated with the record. | Small, 61.0              | 61.0              |
| `customFields`                  | [Custom Fields Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-digital-lending-custom-fields-result.md)[] | Custom fields related to the application form seller item.                                                | Small, 61.0              | 61.0              |
| `engineNumber`                  | String                                                                              | Engine number of the vehicle.                                                                             | Small, 61.0              | 61.0              |
| `id`                            | String                                                                              | Unique identifier of the application form product.                                                        | Small, 61.0              | 61.0              |
| `intendedUse`                   | String                                                                              | Intention or purpose of use for a seller item related to an application form.                             | Small, 61.0              | 61.0              |
| `itemCondition`                 | String                                                                              | Condition of a seller item related to an application form.                                                | Small, 61.0              | 61.0              |
| `make`                          | String                                                                              | Make of the seller item.                                                                                  | Small, 61.0              | 61.0              |
| `mileage`                       | Integer                                                                             | Mileage of the seller item.                                                                               | Small, 61.0              | 61.0              |
| `model`                         | String                                                                              | Model of the seller item.                                                                                 | Small, 61.0              | 61.0              |
| `name`                          | String                                                                              | Name of the application form seller item record.                                                          | Small, 61.0              | 61.0              |
| `partyFinancial​AssetId`        | String                                                                              | Details about the financial asset owned by an individual or account.                                      | Small, 61.0              | 61.0              |
| `price`                         | Double                                                                              | Price of the product.                                                                                     | Small, 61.0              | 61.0              |
| `propertyAddress`               | [Address Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-address-result.md)                               | Address of the property.                                                                                  | Small, 61.0              | 61.0              |
| `propertyAge`                   | Double                                                                              | Age of the property.                                                                                      | Small, 61.0              | 61.0              |
| `propertyUnit​Identifier`       | String                                                                              | Unit identifier of the property.                                                                          | Small, 61.0              | 61.0              |
| `recordTypeId`                  | String                                                                              | ID of the record type assigned to this object.                                                            | Small, 61.0              | 61.0              |
| `reference​ObjectId`            | String                                                                              | Product that the applicant has shown interest in buying.                                                  | Small, 61.0              | 61.0              |
| `scheduled​DeliveryDate`        | String                                                                              | Delivery date of the product to the applicant.                                                            | Small, 61.0              | 61.0              |
| `sellerId`                      | String                                                                              | Account ID of the vendor who is selling the asset. This is also the beneficiary.                          | Small, 61.0              | 61.0              |
| `trim`                          | String                                                                              | Trim type of the seller item.                                                                             | Small, 61.0              | 61.0              |
| `type`                          | String                                                                              | Type of product.                                                                                          | Small, 61.0              | 61.0              |
| `vehicle​Identification​Number` | String                                                                              | Unique identifier for the vehicle.                                                                        | Small, 61.0              | 61.0              |
| `vehicle​Registration​Number`   | String                                                                              | Registration number of the vehicle.                                                                       | Small, 61.0              | 61.0              |
| `year`                          | Integer                                                                             | Manufacture date of the seller item.                                                                      | Small, 61.0              | 61.0              |
