---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ea64292cfd49c98eb1e3c27a227b9cf00161693c8b6a180de63e573ccad440b
title: Prospect DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-prospect_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-prospect_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8f14dce39cf14ff9e994f74e10e75b8034e7681ce485174e701b84af444b235
products:
  - Data 360
---
# Prospect DLO Mappings

The Prospect object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Prospect](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Prospect_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ContactPointEmail DMO Object
The Prospect DLO is mapped to the [ContactPointEmail DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-contactpointemaildmo-dmo.md).


![Mapping diagram for Prospect DLO to ContactPointEmail DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Prospect_to_ContactPointEmailDmo_def_v3.svg '{"class": "image-lg"}')
* The Prospect DLO field **DataSource** maps to the ContactPointEmail DMO Object **DataSourceId** field.
* The Prospect DLO field **DataSourceObject** maps to the ContactPointEmail DMO Object **DataSourceObjectId** field.
* The Prospect DLO field **Email** maps to the ContactPointEmail DMO Object **EmailAddress** field.
* The Prospect DLO field **Id** maps to the ContactPointEmail DMO Object **Id** field.
* The Prospect DLO field **Id** maps to the ContactPointEmail DMO Object **PartyId** field.

## Mappings to the ContactPointAddress DMO Object
The Prospect DLO is mapped to the [ContactPointAddress DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-contactpointaddressdmo-dmo.md).


![Mapping diagram for Prospect DLO to ContactPointAddress DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Prospect_to_ContactPointAddressDmo_def_v3.svg '{"class": "image-lg"}')
* The Prospect DLO field **City** maps to the ContactPointAddress DMO Object **CityId** field.
* The Prospect DLO field **Country** maps to the ContactPointAddress DMO Object **CountryId** field.
* The Prospect DLO field **DataSource** maps to the ContactPointAddress DMO Object **DataSourceId** field.
* The Prospect DLO field **DataSourceObject** maps to the ContactPointAddress DMO Object **DataSourceObjectId** field.
* The Prospect DLO field **Id** maps to the ContactPointAddress DMO Object **Id** field.
* The Prospect DLO field **Id** maps to the ContactPointAddress DMO Object **PartyId** field.
* The Prospect DLO field **Latitude** maps to the ContactPointAddress DMO Object **GeoLatitude** field.
* The Prospect DLO field **Longitude** maps to the ContactPointAddress DMO Object **GeoLongitude** field.
* The Prospect DLO field **PostalCode** maps to the ContactPointAddress DMO Object **PostalCodeId** field.
* The Prospect DLO field **State** maps to the ContactPointAddress DMO Object **StateProvinceId** field.
* The Prospect DLO field **Street** maps to the ContactPointAddress DMO Object **AddressLine1** field.

## Mappings to the Individual DMO Object
The Prospect DLO is mapped to the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-individualdmo-dmo.md).


![Mapping diagram for Prospect DLO to Individual DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Prospect_to_IndividualDmo_def_v3.svg '{"class": "image-lg"}')
* The Prospect DLO field **CreatedDate** maps to the Individual DMO Object **CreatedDate** field.
* The Prospect DLO field **DataSource** maps to the Individual DMO Object **DataSourceId** field.
* The Prospect DLO field **DataSourceObject** maps to the Individual DMO Object **DataSourceObjectId** field.
* The Prospect DLO field **FirstName** maps to the Individual DMO Object **FirstName** field.
* The Prospect DLO field **Id** maps to the Individual DMO Object **ExternalRecordId** field.
* The Prospect DLO field **Id** maps to the Individual DMO Object **Id** field.
* The Prospect DLO field **LastModifiedDate** maps to the Individual DMO Object **LastModifiedDate** field.
* The Prospect DLO field **LastName** maps to the Individual DMO Object **LastName** field.
* The Prospect DLO field **Name** maps to the Individual DMO Object **PersonName** field.
* The Prospect DLO field **Salutation** maps to the Individual DMO Object **Salutation** field.
* The Prospect DLO field **SfdcOrganizationId** maps to the Individual DMO Object **ExternalSourceId** field.
* The Prospect DLO field **Title** maps to the Individual DMO Object **TitleName** field.

## Mappings to the IdentityMatch DMO Object
The Prospect DLO is mapped to the [IdentityMatch DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-identitymatchdmo-dmo.md).


![Mapping diagram for Prospect DLO to IdentityMatch DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Prospect_to_IdentityMatchDmo_def_v3.svg '{"class": "image-lg"}')
* The Prospect DLO field **DataSource** maps to the IdentityMatch DMO Object **DataSourceId** field.
* The Prospect DLO field **DataSourceObject** maps to the IdentityMatch DMO Object **DataSourceObjectId** field.
* The Prospect DLO field **Identity_Match_ID** maps to the IdentityMatch DMO Object **Id** field.
* The Prospect DLO field **Identity_Match_Matching_Object** maps to the IdentityMatch DMO Object **MatchingObject** field.
* The Prospect DLO field **Identity_Match_Object** maps to the IdentityMatch DMO Object **Object** field.
* The Prospect DLO field **Identity_Match_Record** maps to the IdentityMatch DMO Object **RecordId** field.
* The Prospect DLO field **Identity_Match_Type** maps to the IdentityMatch DMO Object **IdentityMatchType** field.
* The Prospect DLO field **Identity_Match_Weight** maps to the IdentityMatch DMO Object **IdentityMatchWeight** field.
* The Prospect DLO field **Is_Identity_Match** maps to the IdentityMatch DMO Object **IsAmatch** field.
* The Prospect DLO field **Matching_Record** maps to the IdentityMatch DMO Object **MatchingRecordId** field.

## Mappings to the ContactPointPhone DMO Object
The Prospect DLO is mapped to the [ContactPointPhone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-contactpointphonedmo-dmo.md).


![Mapping diagram for Prospect DLO to ContactPointPhone DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Prospect_to_ContactPointPhoneDmo_def_v3.svg '{"class": "image-lg"}')
* The Prospect DLO field **DataSource** maps to the ContactPointPhone DMO Object **DataSourceId** field.
* The Prospect DLO field **DataSourceObject** maps to the ContactPointPhone DMO Object **DataSourceObjectId** field.
* The Prospect DLO field **Id** maps to the ContactPointPhone DMO Object **Id** field.
* The Prospect DLO field **Id** maps to the ContactPointPhone DMO Object **PartyId** field.
* The Prospect DLO field **Phone** maps to the ContactPointPhone DMO Object **FormattedE164PhoneNumber** field.
* The Prospect DLO field **Phone** maps to the ContactPointPhone DMO Object **TelephoneNumber** field.

## Mappings to the Prospect DMO Object
The Prospect DLO is mapped to the [Prospect DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-prospectdmo-dmo.md).


![Mapping diagram for Prospect DLO to Prospect DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Prospect_to_ProspectDmo_def_v3.svg '{"class": "image-lg"}')
* The Prospect DLO field **AnnualRevenue** maps to the Prospect DMO Object **AnnualRevenueAmount** field.
* The Prospect DLO field **Company** maps to the Prospect DMO Object **CompanyName** field.
* The Prospect DLO field **ConvertedAccountId** maps to the Prospect DMO Object **ConvertedAccountId** field.
* The Prospect DLO field **ConvertedContactId** maps to the Prospect DMO Object **ConvertedAccountContactId** field.
* The Prospect DLO field **ConvertedDate** maps to the Prospect DMO Object **ConvertedDateTime** field.
* The Prospect DLO field **ConvertedLeadId** maps to the Prospect DMO Object **ConvertedLeadId** field.
* The Prospect DLO field **ConvertedOpportunityId** maps to the Prospect DMO Object **ConvertedOpportunityId** field.
* The Prospect DLO field **DataSourceObject** maps to the Prospect DMO Object **DataSourceObjectId** field.
* The Prospect DLO field **DataSource** maps to the Prospect DMO Object **DataSourceId** field.
* The Prospect DLO field **Description** maps to the Prospect DMO Object **Description** field.
* The Prospect DLO field **Id** maps to the Prospect DMO Object **ContactPointAddressId** field.
* The Prospect DLO field **Id** maps to the Prospect DMO Object **ContactPointEmailId** field.
* The Prospect DLO field **Id** maps to the Prospect DMO Object **ContactPointPhoneId** field.
* The Prospect DLO field **Id** maps to the Prospect DMO Object **Id** field.
* The Prospect DLO field **Id** maps to the Prospect DMO Object **IndividualId** field.
* The Prospect DLO field **Industry** maps to the Prospect DMO Object **Industry** field.
* The Prospect DLO field **IsConvertedBoolean** maps to the Prospect DMO Object **IsConverted** field.
* The Prospect DLO field **LeadSource** maps to the Prospect DMO Object **LeadSource** field.
* The Prospect DLO field **NumberOfEmployees** maps to the Prospect DMO Object **EmployeeCount** field.
* The Prospect DLO field **ProspectStatus** maps to the Prospect DMO Object **ProspectStatus** field.
