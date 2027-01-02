---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 970cd2d5b5d24d821736638c1f773084164c731eb1d10689c3c4bbb60a156080
title: Contact DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-contact_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-contact_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f2cfbdc993fa1cbd00712f24afc4c491e45e13d399b23d8aa9322c87795ef8a
products:
  - Data 360
---
# Contact DLO Mappings

The Contact object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Contact](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Contact_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ContactPointEmail DMO Object
The Contact DLO is mapped to the [ContactPointEmail DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-contactpointemaildmo-dmo.md).


![Mapping diagram for Contact DLO to ContactPointEmail DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Contact_to_ContactPointEmailDmo_def_v3.svg '{"class": "image-lg"}')
* The Contact DLO field **EmailBouncedDate** maps to the ContactPointEmail DMO Object **EmailLatestBounceDateTime** field.
* The Contact DLO field **EmailBouncedReason** maps to the ContactPointEmail DMO Object **EmailLatestBounceReasonText** field.
* The Contact DLO field **Email** maps to the ContactPointEmail DMO Object **EmailAddress** field.
* The Contact DLO field **Id** maps to the ContactPointEmail DMO Object **Id** field.
* The Contact DLO field **Id** maps to the ContactPointEmail DMO Object **PartyId** field.
* The Contact DLO field **DataSource** maps to the ContactPointEmail DMO Object **DataSourceId** field.
* The Contact DLO field **DataSourceObject** maps to the ContactPointEmail DMO Object **DataSourceObjectId** field.
* The Contact DLO field **CreatedDate** maps to the ContactPointEmail DMO Object **CreatedDate** field.
* The Contact DLO field **LastModifiedDate** maps to the ContactPointEmail DMO Object **LastModifiedDate** field.

## Mappings to the Individual DMO Object
The Contact DLO is mapped to the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-individualdmo-dmo.md).


![Mapping diagram for Contact DLO to Individual DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Contact_to_IndividualDmo_def_v3.svg '{"class": "image-lg"}')
* The Contact DLO field **AccountId** maps to the Individual DMO Object **PrimaryAccountId** field.
* The Contact DLO field **Birthdate** maps to the Individual DMO Object **BirthDate** field.
* The Contact DLO field **Mapped_BirthDate** maps to the Individual DMO Object **BirthDt** field.
* The Contact DLO field **DeceasedDate** maps to the Individual DMO Object **DeathDate** field.
* The Contact DLO field **FirstName** maps to the Individual DMO Object **FirstName** field.
* The Contact DLO field **GenderIdentity** maps to the Individual DMO Object **GenderIdentity** field.
* The Contact DLO field **Gender** maps to the Individual DMO Object **GenderId** field.
* The Contact DLO field **Id** maps to the Individual DMO Object **ExternalRecordId** field.
* The Contact DLO field **Id** maps to the Individual DMO Object **Id** field.
* The Contact DLO field **Id** maps to the Individual DMO Object **PartyId** field.
* The Contact DLO field **LastModifiedDate** maps to the Individual DMO Object **LastModifiedDate** field.
* The Contact DLO field **LastName** maps to the Individual DMO Object **LastName** field.
* The Contact DLO field **Name** maps to the Individual DMO Object **PersonName** field.
* The Contact DLO field **PhotoUrl** maps to the Individual DMO Object **PhotoUrl** field.
* The Contact DLO field **Pronouns** maps to the Individual DMO Object **Pronoun** field.
* The Contact DLO field **Salutation** maps to the Individual DMO Object **Salutation** field.
* The Contact DLO field **SfdcOrganizationId** maps to the Individual DMO Object **ExternalSourceId** field.
* The Contact DLO field **DataSource** maps to the Individual DMO Object **DataSourceId** field.
* The Contact DLO field **DataSourceObject** maps to the Individual DMO Object **DataSourceObjectId** field.
* The Contact DLO field **Title** maps to the Individual DMO Object **TitleName** field.
* The Contact DLO field **CreatedDate** maps to the Individual DMO Object **CreatedDate** field.

## Mappings to the ContactPointAddress DMO Object
The Contact DLO is mapped to the [ContactPointAddress DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-contactpointaddressdmo-dmo.md).


![Mapping diagram for Contact DLO to ContactPointAddress DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Contact_to_ContactPointAddressDmo_def_v3.svg '{"class": "image-lg"}')
* The Contact DLO field **CreatedDate** maps to the ContactPointAddress DMO Object **CreatedDate** field.
* The Contact DLO field **Id** maps to the ContactPointAddress DMO Object **Id** field.
* The Contact DLO field **Id** maps to the ContactPointAddress DMO Object **PartyId** field.
* The Contact DLO field **LastModifiedDate** maps to the ContactPointAddress DMO Object **LastModifiedDate** field.
* The Contact DLO field **MailingCity** maps to the ContactPointAddress DMO Object **CityId** field.
* The Contact DLO field **MailingCountry** maps to the ContactPointAddress DMO Object **CountryId** field.
* The Contact DLO field **MailingLatitude** maps to the ContactPointAddress DMO Object **GeoLatitude** field.
* The Contact DLO field **MailingLongitude** maps to the ContactPointAddress DMO Object **GeoLongitude** field.
* The Contact DLO field **MailingPostalCode** maps to the ContactPointAddress DMO Object **PostalCodeId** field.
* The Contact DLO field **MailingState** maps to the ContactPointAddress DMO Object **StateProvinceId** field.
* The Contact DLO field **MailingStreet** maps to the ContactPointAddress DMO Object **AddressLine1** field.
* The Contact DLO field **DataSource** maps to the ContactPointAddress DMO Object **DataSourceId** field.
* The Contact DLO field **DataSourceObject** maps to the ContactPointAddress DMO Object **DataSourceObjectId** field.
* The Contact DLO field **MailingCity** maps to the ContactPointAddress DMO Object **CityName** field.
* The Contact DLO field **MailingCountry** maps to the ContactPointAddress DMO Object **CountryName** field.
* The Contact DLO field **MailingPostalCode** maps to the ContactPointAddress DMO Object **PostalCodeText** field.
* The Contact DLO field **MailingState** maps to the ContactPointAddress DMO Object **StateProvinceName** field.

## Mappings to the ContactPointPhone DMO Object
The Contact DLO is mapped to the [ContactPointPhone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-contactpointphonedmo-dmo.md).


![Mapping diagram for Contact DLO to ContactPointPhone DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Contact_to_ContactPointPhoneDmo_def_v3.svg '{"class": "image-lg"}')
* The Contact DLO field **CreatedDate** maps to the ContactPointPhone DMO Object **CreatedDate** field.
* The Contact DLO field **Id** maps to the ContactPointPhone DMO Object **Id** field.
* The Contact DLO field **Id** maps to the ContactPointPhone DMO Object **PartyId** field.
* The Contact DLO field **LastModifiedDate** maps to the ContactPointPhone DMO Object **LastModifiedDate** field.
* The Contact DLO field **Phone** maps to the ContactPointPhone DMO Object **TelephoneNumber** field.
* The Contact DLO field **DataSource** maps to the ContactPointPhone DMO Object **DataSourceId** field.
* The Contact DLO field **DataSourceObject** maps to the ContactPointPhone DMO Object **DataSourceObjectId** field.
* The Contact DLO field **MobilePhone** maps to the ContactPointPhone DMO Object **ForPersonalUse** field.
* The Contact DLO field **Phone** maps to the ContactPointPhone DMO Object **ForBusinessUse** field.

## Mappings to the AccountContact DMO Object
The Contact DLO is mapped to the [AccountContact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-accountcontactdmo-dmo.md).


![Mapping diagram for Contact DLO to AccountContact DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Contact_to_AccountContactDmo_def_v3.svg '{"class": "image-lg"}')
* The Contact DLO field **AccountId** maps to the AccountContact DMO Object **AccountId** field.
* The Contact DLO field **AssistantName** maps to the AccountContact DMO Object **AssistantName** field.
* The Contact DLO field **AssistantPhone** maps to the AccountContact DMO Object **AssistantPhone** field.
* The Contact DLO field **CreatedDate** maps to the AccountContact DMO Object **CreatedDate** field.
* The Contact DLO field **Department** maps to the AccountContact DMO Object **DepartmentName** field.
* The Contact DLO field **Fax** maps to the AccountContact DMO Object **FaxPhoneId** field.
* The Contact DLO field **FirstName** maps to the AccountContact DMO Object **FirstName** field.
* The Contact DLO field **GenderIdentity** maps to the AccountContact DMO Object **Gender** field.
* The Contact DLO field **Id** maps to the AccountContact DMO Object **HomePhoneId** field.
* The Contact DLO field **Id** maps to the AccountContact DMO Object **BusinessPhoneId** field.
* The Contact DLO field **Id** maps to the AccountContact DMO Object **ContactEmailId** field.
* The Contact DLO field **Id** maps to the AccountContact DMO Object **Id** field.
* The Contact DLO field **Id** maps to the AccountContact DMO Object **IndividualId** field.
* The Contact DLO field **Id** maps to the AccountContact DMO Object **MailingAddressId** field.
* The Contact DLO field **LastActivityDate** maps to the AccountContact DMO Object **LastActivityDate** field.
* The Contact DLO field **LastModifiedDate** maps to the AccountContact DMO Object **LastModifiedDate** field.
* The Contact DLO field **LastName** maps to the AccountContact DMO Object **LastName** field.
* The Contact DLO field **Id** maps to the AccountContact DMO Object **MobilePhoneId** field.
* The Contact DLO field **ReportsToId** maps to the AccountContact DMO Object **ReportsToAccountContactId** field.
* The Contact DLO field **Title** maps to the AccountContact DMO Object **Title** field.
* The Contact DLO field **DataSource** maps to the AccountContact DMO Object **DataSourceId** field.
* The Contact DLO field **DataSourceObject** maps to the AccountContact DMO Object **DataSourceObjectId** field.
* The Contact DLO field **Name** maps to the AccountContact DMO Object **PersonName** field.
* The Contact DLO field **OwnerId** maps to the AccountContact DMO Object **OwnerId** field.

## Mappings to the Party DMO Object
The Contact DLO is mapped to the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-partydmo-dmo.md).


![Mapping diagram for Contact DLO to Party DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Contact_to_PartyDmo_def_v3.svg '{"class": "image-lg"}')
* The Contact DLO field **DataSourceObject** maps to the Party DMO Object **DataSourceObjectId** field.
* The Contact DLO field **DataSource** maps to the Party DMO Object **DataSourceId** field.
* The Contact DLO field **Id** maps to the Party DMO Object **Id** field.
* The Contact DLO field **Id** maps to the Party DMO Object **IndividualId** field.
