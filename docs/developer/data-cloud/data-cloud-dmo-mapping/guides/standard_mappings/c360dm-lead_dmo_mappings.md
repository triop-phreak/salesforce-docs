---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7958f1fe9ad84291f97dc2d5ed58b017110279d0e68d254bbdacb86873424ec
title: Lead DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-lead_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-lead_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c1b8498ded95ce32cf4cd4b779bc39886ae8f6b83151e1dfcffa4ae39672c07
products:
  - Data 360
---
# Lead DLO Mappings

The Lead object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Lead](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Lead_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ContactPointEmail DMO Object
The Lead DLO is mapped to the [ContactPointEmail DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-contactpointemaildmo-dmo.md).


![Mapping diagram for Lead DLO to ContactPointEmail DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Lead_to_ContactPointEmailDmo_def_v3.svg '{"class": "image-lg"}')
* The Lead DLO field **DataSource** maps to the ContactPointEmail DMO Object **DataSourceId** field.
* The Lead DLO field **DataSourceObject** maps to the ContactPointEmail DMO Object **DataSourceObjectId** field.
* The Lead DLO field **EmailBouncedDate** maps to the ContactPointEmail DMO Object **EmailLatestBounceDateTime** field.
* The Lead DLO field **EmailBouncedReason** maps to the ContactPointEmail DMO Object **EmailLatestBounceReasonText** field.
* The Lead DLO field **Email** maps to the ContactPointEmail DMO Object **EmailAddress** field.
* The Lead DLO field **Id** maps to the ContactPointEmail DMO Object **Id** field.
* The Lead DLO field **Id** maps to the ContactPointEmail DMO Object **PartyId** field.

## Mappings to the Party DMO Object
The Lead DLO is mapped to the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-partydmo-dmo.md).


![Mapping diagram for Lead DLO to Party DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Lead_to_PartyDmo_def_v3.svg '{"class": "image-lg"}')
* The Lead DLO field **Id** maps to the Party DMO Object **Id** field.
* The Lead DLO field **Id** maps to the Party DMO Object **IndividualId** field.

## Mappings to the ContactPointAddress DMO Object
The Lead DLO is mapped to the [ContactPointAddress DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-contactpointaddressdmo-dmo.md).


![Mapping diagram for Lead DLO to ContactPointAddress DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Lead_to_ContactPointAddressDmo_def_v3.svg '{"class": "image-lg"}')
* The Lead DLO field **City** maps to the ContactPointAddress DMO Object **CityId** field.
* The Lead DLO field **Country** maps to the ContactPointAddress DMO Object **CountryId** field.
* The Lead DLO field **DataSource** maps to the ContactPointAddress DMO Object **DataSourceId** field.
* The Lead DLO field **DataSourceObject** maps to the ContactPointAddress DMO Object **DataSourceObjectId** field.
* The Lead DLO field **Id** maps to the ContactPointAddress DMO Object **Id** field.
* The Lead DLO field **Id** maps to the ContactPointAddress DMO Object **PartyId** field.
* The Lead DLO field **Latitude** maps to the ContactPointAddress DMO Object **GeoLatitude** field.
* The Lead DLO field **Longitude** maps to the ContactPointAddress DMO Object **GeoLongitude** field.
* The Lead DLO field **PostalCode** maps to the ContactPointAddress DMO Object **PostalCodeId** field.
* The Lead DLO field **State** maps to the ContactPointAddress DMO Object **StateProvinceId** field.
* The Lead DLO field **Street** maps to the ContactPointAddress DMO Object **AddressLine1** field.

## Mappings to the Individual DMO Object
The Lead DLO is mapped to the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-individualdmo-dmo.md).


![Mapping diagram for Lead DLO to Individual DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Lead_to_IndividualDmo_def_v3.svg '{"class": "image-lg"}')
* The Lead DLO field **ConvertedAccountId** maps to the Individual DMO Object **PrimaryAccountId** field.
* The Lead DLO field **CreatedDate** maps to the Individual DMO Object **CreatedDate** field.
* The Lead DLO field **DataSource** maps to the Individual DMO Object **DataSourceId** field.
* The Lead DLO field **DataSourceObject** maps to the Individual DMO Object **DataSourceObjectId** field.
* The Lead DLO field **FirstName** maps to the Individual DMO Object **FirstName** field.
* The Lead DLO field **Id** maps to the Individual DMO Object **ExternalRecordId** field.
* The Lead DLO field **Id** maps to the Individual DMO Object **Id** field.
* The Lead DLO field **LastModifiedDate** maps to the Individual DMO Object **LastModifiedDate** field.
* The Lead DLO field **LastName** maps to the Individual DMO Object **LastName** field.
* The Lead DLO field **Name** maps to the Individual DMO Object **PersonName** field.
* The Lead DLO field **PhotoUrl** maps to the Individual DMO Object **PhotoUrl** field.
* The Lead DLO field **Salutation** maps to the Individual DMO Object **Salutation** field.
* The Lead DLO field **SfdcOrganizationId** maps to the Individual DMO Object **ExternalSourceId** field.

## Mappings to the IdentityMatch DMO Object
The Lead DLO is mapped to the [IdentityMatch DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-identitymatchdmo-dmo.md).


![Mapping diagram for Lead DLO to IdentityMatch DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Lead_to_IdentityMatchDmo_def_v3.svg '{"class": "image-lg"}')
* The Lead DLO field **ConvertedContactId** maps to the IdentityMatch DMO Object **MatchingRecordId** field.
* The Lead DLO field **CreatedDate** maps to the IdentityMatch DMO Object **CreatedDate** field.
* The Lead DLO field **DataSource** maps to the IdentityMatch DMO Object **DataSourceId** field.
* The Lead DLO field **DataSourceObject** maps to the IdentityMatch DMO Object **DataSourceObjectId** field.
* The Lead DLO field **Id** maps to the IdentityMatch DMO Object **RecordId** field.
* The Lead DLO field **IdentityIsAMatch** maps to the IdentityMatch DMO Object **IsAmatch** field.
* The Lead DLO field **IdentityMatchId** maps to the IdentityMatch DMO Object **Id** field.
* The Lead DLO field **IdentityMatchingObject** maps to the IdentityMatch DMO Object **MatchingObject** field.
* The Lead DLO field **IdentityMatchType** maps to the IdentityMatch DMO Object **IdentityMatchType** field.
* The Lead DLO field **IdentityMatchWeight** maps to the IdentityMatch DMO Object **IdentityMatchWeight** field.
* The Lead DLO field **IdentityObject** maps to the IdentityMatch DMO Object **Object** field.
* The Lead DLO field **LastModifiedDate** maps to the IdentityMatch DMO Object **LastModifiedDate** field.

## Mappings to the Lead DMO Object
The Lead DLO is mapped to the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-leaddmo-dmo.md).


![Mapping diagram for Lead DLO to Lead DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Lead_to_LeadDmo_def_v3.svg '{"class": "image-lg"}')
* The Lead DLO field **AnnualRevenue** maps to the Lead DMO Object **AnnualRevenue** field.
* The Lead DLO field **City** maps to the Lead DMO Object **City** field.
* The Lead DLO field **Company** maps to the Lead DMO Object **CompanyName** field.
* The Lead DLO field **ConvertedAccountId** maps to the Lead DMO Object **ConvertedToAccountId** field.
* The Lead DLO field **ConvertedContactId** maps to the Lead DMO Object **ConvertedToAccountContactId** field.
* The Lead DLO field **ConvertedDate** maps to the Lead DMO Object **ConvertedDate** field.
* The Lead DLO field **Fmla_ConvertedDt_Date** maps to the Lead DMO Object **ConvertedDt** field.
* The Lead DLO field **ConvertedOpportunityId** maps to the Lead DMO Object **ConvertedToOpportunityId** field.
* The Lead DLO field **Country** maps to the Lead DMO Object **CountryId** field.
* The Lead DLO field **CreatedDate** maps to the Lead DMO Object **CreatedDate** field.
* The Lead DLO field **DataSource** maps to the Lead DMO Object **DataSourceId** field.
* The Lead DLO field **DataSourceObject** maps to the Lead DMO Object **DataSourceObjectId** field.
* The Lead DLO field **Description** maps to the Lead DMO Object **Description** field.
* The Lead DLO field **EmailBouncedDate** maps to the Lead DMO Object **EmailBouncedDate** field.
* The Lead DLO field **EmailBouncedReason** maps to the Lead DMO Object **EmailBouncedReason** field.
* The Lead DLO field **Id** maps to the Lead DMO Object **ContactPointEmailId** field.
* The Lead DLO field **Id** maps to the Lead DMO Object **Id** field.
* The Lead DLO field **Id** maps to the Lead DMO Object **PartyId** field.
* The Lead DLO field **Id** maps to the Lead DMO Object **PhoneContactPointId** field.
* The Lead DLO field **Industry** maps to the Lead DMO Object **IndustryId** field.
* The Lead DLO field **IsConverted** maps to the Lead DMO Object **IsConverted** field.
* The Lead DLO field **LastActivityDate** maps to the Lead DMO Object **LastActivityDate** field.
* The Lead DLO field **LastModifiedDate** maps to the Lead DMO Object **LastModifiedDate** field.
* The Lead DLO field **Latitude** maps to the Lead DMO Object **GeoCodeLatitude** field.
* The Lead DLO field **LeadSource** maps to the Lead DMO Object **LeadSourceId** field.
* The Lead DLO field **Longitude** maps to the Lead DMO Object **GeoCodeLongitude** field.
* The Lead DLO field **NumberOfEmployees** maps to the Lead DMO Object **EmployeeCount** field.
* The Lead DLO field **PhotoUrl** maps to the Lead DMO Object **PhotoUrl** field.
* The Lead DLO field **PostalCode** maps to the Lead DMO Object **PostalCodeId** field.
* The Lead DLO field **Rating** maps to the Lead DMO Object **LeadRating** field.
* The Lead DLO field **State** maps to the Lead DMO Object **StateProvinceId** field.
* The Lead DLO field **Status** maps to the Lead DMO Object **LeadStatusId** field.
* The Lead DLO field **Street** maps to the Lead DMO Object **StreetName** field.
* The Lead DLO field **Title** maps to the Lead DMO Object **Title** field.
* The Lead DLO field **Website** maps to the Lead DMO Object **Website** field.
* The Lead DLO field **OwnerId** maps to the Lead DMO Object **OwnerId** field.
* The Lead DLO field **Name** maps to the Lead DMO Object **PersonName** field.

## Mappings to the ContactPointPhone DMO Object
The Lead DLO is mapped to the [ContactPointPhone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-contactpointphonedmo-dmo.md).


![Mapping diagram for Lead DLO to ContactPointPhone DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Lead_to_ContactPointPhoneDmo_def_v3.svg '{"class": "image-lg"}')
* The Lead DLO field **DataSource** maps to the ContactPointPhone DMO Object **DataSourceId** field.
* The Lead DLO field **DataSourceObject** maps to the ContactPointPhone DMO Object **DataSourceObjectId** field.
* The Lead DLO field **Id** maps to the ContactPointPhone DMO Object **Id** field.
* The Lead DLO field **Id** maps to the ContactPointPhone DMO Object **PartyId** field.
* The Lead DLO field **Phone** maps to the ContactPointPhone DMO Object **FormattedE164PhoneNumber** field.
* The Lead DLO field **Phone** maps to the ContactPointPhone DMO Object **TelephoneNumber** field.
