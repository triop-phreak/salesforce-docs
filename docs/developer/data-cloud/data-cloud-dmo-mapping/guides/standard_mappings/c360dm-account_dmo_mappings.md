---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 077f1cb1a2c02103783265ad6d9d13e14123e4b5665e07170b903399fc467d3a
title: Account DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-account_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-account_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea5843a054a23bef442066c5e1bf5e6500598185c0852623e7f2a54a3c08ea4b
products:
  - Data 360
---
# Account DLO Mappings

The Account object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Account](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Account_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Account DMO Object
The Account DLO is mapped to the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-accountdmo-dmo.md).


![Mapping diagram for Account DLO to Account DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Account_to_AccountDmo_def_v3.svg '{"class": "image-lg"}')
* The Account DLO field **AccountNumber** maps to the Account DMO Object **Number** field.
* The Account DLO field **AccountSource** maps to the Account DMO Object **AccountSource** field.
* The Account DLO field **CreatedDate** maps to the Account DMO Object **CreatedDate** field.
* The Account DLO field **Description** maps to the Account DMO Object **Description** field.
* The Account DLO field **Id** maps to the Account DMO Object **BillContactAddressId** field.
* The Account DLO field **Id** maps to the Account DMO Object **Id** field.
* The Account DLO field **Id** maps to the Account DMO Object **SalesPhoneId** field.
* The Account DLO field **LastActivityDate** maps to the Account DMO Object **LastActivityDate** field.
* The Account DLO field **LastModifiedDate** maps to the Account DMO Object **LastModifiedDate** field.
* The Account DLO field **Name** maps to the Account DMO Object **NameInterfaceField** field.
* The Account DLO field **ParentId** maps to the Account DMO Object **ParentAccountId** field.
* The Account DLO field **IsPersonAccount** maps to the Account DMO Object **IsIndividual** field.
* The Account DLO field **Type** maps to the Account DMO Object **AccountTypeId** field.
* The Account DLO field **Type** maps to the Account DMO Object **AccountBusinessType** field.
* The Account DLO field **Type** maps to the Account DMO Object **AccountType** field.
* The Account DLO field **DataSource** maps to the Account DMO Object **DataSourceId** field.
* The Account DLO field **DataSourceObject** maps to the Account DMO Object **DataSourceObjectId** field.
* The Account DLO field **AnnualRevenue** maps to the Account DMO Object **AnnualRevenueAmount** field.
* The Account DLO field **Industry** maps to the Account DMO Object **PrimaryIndustry** field.
* The Account DLO field **NumberOfEmployees** maps to the Account DMO Object **EmployeeCount** field.
* The Account DLO field **OwnerId** maps to the Account DMO Object **OwnerId** field.
* The Account DLO field **Ownership** maps to the Account DMO Object **AccountOwnershipType** field.
* The Account DLO field **Rating** maps to the Account DMO Object **AccountRatingType** field.
* The Account DLO field **Website** maps to the Account DMO Object **WebsiteAddr** field.
* The Account DLO field **Fax** maps to the Account DMO Object **FaxPhoneId** field.
* The Account DLO field **Phone** maps to the Account DMO Object **ShippingPhoneid** field.
* The Account DLO field **Website** maps to the Account DMO Object **AccountWebsiteUrl** field.
* The Account DLO field **PhotoUrl** maps to the Account DMO Object **ProfileImageUrl** field.

## Mappings to the ContactPointAddress DMO Object
The Account DLO is mapped to the [ContactPointAddress DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-contactpointaddressdmo-dmo.md).


![Mapping diagram for Account DLO to ContactPointAddress DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Account_to_ContactPointAddressDmo_def_v3.svg '{"class": "image-lg"}')
* The Account DLO field **BillingCity** maps to the ContactPointAddress DMO Object **CityId** field.
* The Account DLO field **BillingCountry** maps to the ContactPointAddress DMO Object **CountryId** field.
* The Account DLO field **BillingCountry** maps to the ContactPointAddress DMO Object **CountryName** field.
* The Account DLO field **BillingLatitude** maps to the ContactPointAddress DMO Object **GeoLatitude** field.
* The Account DLO field **BillingLongitude** maps to the ContactPointAddress DMO Object **GeoLongitude** field.
* The Account DLO field **BillingPostalCode** maps to the ContactPointAddress DMO Object **PostalCodeId** field.
* The Account DLO field **BillingState** maps to the ContactPointAddress DMO Object **StateProvinceId** field.
* The Account DLO field **BillingState** maps to the ContactPointAddress DMO Object **StateProvinceName** field.
* The Account DLO field **BillingStreet** maps to the ContactPointAddress DMO Object **AddressLine1** field.
* The Account DLO field **CreatedDate** maps to the ContactPointAddress DMO Object **CreatedDate** field.
* The Account DLO field **DataSource** maps to the ContactPointAddress DMO Object **DataSourceId** field.
* The Account DLO field **DataSourceObject** maps to the ContactPointAddress DMO Object **DataSourceObjectId** field.
* The Account DLO field **LastModifiedDate** maps to the ContactPointAddress DMO Object **LastModifiedDate** field.
* The Account DLO field **Id** maps to the ContactPointAddress DMO Object **Id** field.
* The Account DLO field **Id** maps to the ContactPointAddress DMO Object **PartyId** field.

## Mappings to the ContactPointPhone DMO Object
The Account DLO is mapped to the [ContactPointPhone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-contactpointphonedmo-dmo.md).


![Mapping diagram for Account DLO to ContactPointPhone DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Account_to_ContactPointPhoneDmo_def_v3.svg '{"class": "image-lg"}')
* The Account DLO field **CreatedDate** maps to the ContactPointPhone DMO Object **CreatedDate** field.
* The Account DLO field **Id** maps to the ContactPointPhone DMO Object **Id** field.
* The Account DLO field **Phone** maps to the ContactPointPhone DMO Object **TelephoneNumber** field.
* The Account DLO field **Id** maps to the ContactPointPhone DMO Object **PartyId** field.
* The Account DLO field **DataSource** maps to the ContactPointPhone DMO Object **DataSourceId** field.
* The Account DLO field **DataSourceObject** maps to the ContactPointPhone DMO Object **DataSourceObjectId** field.
* The Account DLO field **Phone** maps to the ContactPointPhone DMO Object **FormattedE164PhoneNumber** field.
* The Account DLO field **LastModifiedDate** maps to the ContactPointPhone DMO Object **LastModifiedDate** field.

## Mappings to the FinancialCustomer DMO Object
The Account DLO is mapped to the [FinancialCustomer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-financialcustomerdmo-dmo.md).


![Mapping diagram for Account DLO to FinancialCustomer DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Account_to_FinancialCustomerDmo_def_v3.svg '{"class": "image-lg"}')
* The Account DLO field **DataSource** maps to the FinancialCustomer DMO Object **DataSourceId** field.
* The Account DLO field **DataSourceObject** maps to the FinancialCustomer DMO Object **DataSourceObjectId** field.
* The Account DLO field **Id** maps to the FinancialCustomer DMO Object **AccountId** field.
* The Account DLO field **Id** maps to the FinancialCustomer DMO Object **Id** field.
* The Account DLO field **Rating** maps to the FinancialCustomer DMO Object **CustomerRating** field.

## Mappings to the Party DMO Object
The Account DLO is mapped to the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-partydmo-dmo.md).


![Mapping diagram for Account DLO to Party DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Account_to_PartyDmo_def_v3.svg '{"class": "image-lg"}')
* The Account DLO field **DataSourceObject** maps to the Party DMO Object **DataSourceObjectId** field.
* The Account DLO field **DataSource** maps to the Party DMO Object **DataSourceId** field.
* The Account DLO field **Id** maps to the Party DMO Object **Id** field.
* The Account DLO field **Type** maps to the Party DMO Object **PartyType** field.
