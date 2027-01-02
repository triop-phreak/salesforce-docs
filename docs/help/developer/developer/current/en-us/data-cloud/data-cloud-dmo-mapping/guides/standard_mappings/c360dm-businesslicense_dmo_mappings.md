---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5acdd04c151b29890daf2784b90f7481d38601479ecc5d9ea0c8797cc538d8b5
title: BusinessLicense DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-businesslicense_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-businesslicense_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d726493ee6df6192e8d1885e12a2bb26b6eced4bb45e89f8938043b6ff3807d9
products:
  - Data 360
---
# BusinessLicense DLO Mappings

The BusinessLicense object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for BusinessLicense](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/BusinessLicense_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the PartyBusinessLicense DMO Object
The BusinessLicense DLO is mapped to the [PartyBusinessLicense DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-partybusinesslicensedmo-dmo.md).


![Mapping diagram for BusinessLicense DLO to PartyBusinessLicense DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/BusinessLicense_to_PartyBusinessLicenseDmo_def_v3.svg '{"class": "image-lg"}')
* The BusinessLicense DLO field **AccountId** maps to the PartyBusinessLicense DMO Object **ReceivingPartyId** field.
* The BusinessLicense DLO field **BusinessTypeId** maps to the PartyBusinessLicense DMO Object **BusinessTypeId** field.
* The BusinessLicense DLO field **ContactPointAddressId** maps to the PartyBusinessLicense DMO Object **ContactPointAddressId** field.
* The BusinessLicense DLO field **DataSourceObject** maps to the PartyBusinessLicense DMO Object **DataSourceObjectId** field.
* The BusinessLicense DLO field **DataSource** maps to the PartyBusinessLicense DMO Object **DataSourceId** field.
* The BusinessLicense DLO field **Id** maps to the PartyBusinessLicense DMO Object **Id** field.
* The BusinessLicense DLO field **Issuer** maps to the PartyBusinessLicense DMO Object **IssuingPartyId** field.
* The BusinessLicense DLO field **LicenseNumber** maps to the PartyBusinessLicense DMO Object **LicenseNumber** field.
* The BusinessLicense DLO field **Status** maps to the PartyBusinessLicense DMO Object **Status** field.
* The BusinessLicense DLO field **VerificationStatus** maps to the PartyBusinessLicense DMO Object **VerificationStatus** field.
* The BusinessLicense DLO field **OwnerId** maps to the PartyBusinessLicense DMO Object **OwnerId** field.
* The BusinessLicense DLO field **AccountId** maps to the PartyBusinessLicense DMO Object **AccountId** field.
* The BusinessLicense DLO field **RegulatoryAuthorizationTypeId** maps to the PartyBusinessLicense DMO Object **RegulatoryAuthTypeId** field.
* The BusinessLicense DLO field **Verified_Date_Transformed** maps to the PartyBusinessLicense DMO Object **VerifiedOnDate** field.
* The BusinessLicense DLO field **Period_End_Transformed** maps to the PartyBusinessLicense DMO Object **LicenseExpirationDate** field.
* The BusinessLicense DLO field **Is_Active_Transformed** maps to the PartyBusinessLicense DMO Object **IsActive** field.
* The BusinessLicense DLO field **ApplicationFormId** maps to the PartyBusinessLicense DMO Object **ApplicationFormId** field.
* The BusinessLicense DLO field **Identifier** maps to the PartyBusinessLicense DMO Object **LicenseIdentifier** field.
* The BusinessLicense DLO field **ContactId** maps to the PartyBusinessLicense DMO Object **ContactId** field.
* The BusinessLicense DLO field **Name** maps to the PartyBusinessLicense DMO Object **NameInterfaceField** field.
* The BusinessLicense DLO field **ParentBusinessLicenseId** maps to the PartyBusinessLicense DMO Object **ParentPartyBusinessLicenseId** field.
