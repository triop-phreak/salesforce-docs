---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6be80de9ef2e31cfbb50b8249677f68817d57f550b0d0d63c515a5d5faa7656
title: BusinessLicenseApplication DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-businesslicenseapplication_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-businesslicenseapplication_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0530f65a90f2f0a93428d69b990bbd95581d70298404dcf1b477abe0ee5bbc65
products:
  - Data 360
---
# BusinessLicenseApplication DLO Mappings

The BusinessLicenseApplication object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for BusinessLicenseApplication](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/BusinessLicenseApplication_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the AuthorizationApplication DMO Object
The BusinessLicenseApplication DLO is mapped to the [AuthorizationApplication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-authorizationapplicationdmo-dmo.md).


![Mapping diagram for BusinessLicenseApplication DLO to AuthorizationApplication DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/BusinessLicenseApplication_to_AuthorizationApplicationDmo_def_v3.svg '{"class": "image-lg"}')
* The BusinessLicenseApplication DLO field **ApplicationType** maps to the AuthorizationApplication DMO Object **BusinessTypeId** field.
* The BusinessLicenseApplication DLO field **DataSource** maps to the AuthorizationApplication DMO Object **DataSourceId** field.
* The BusinessLicenseApplication DLO field **DataSourceObject** maps to the AuthorizationApplication DMO Object **DataSourceObjectId** field.
* The BusinessLicenseApplication DLO field **Id** maps to the AuthorizationApplication DMO Object **ApplicationId** field.
* The BusinessLicenseApplication DLO field **Id** maps to the AuthorizationApplication DMO Object **Id** field.
* The BusinessLicenseApplication DLO field **OwnerId** maps to the AuthorizationApplication DMO Object **OwnerId** field.
* The BusinessLicenseApplication DLO field **ApplicationType** maps to the AuthorizationApplication DMO Object **SubmissionType** field.
* The BusinessLicenseApplication DLO field **LicenseTypeId** maps to the AuthorizationApplication DMO Object **RegulatoryAuthTypeId** field.
* The BusinessLicenseApplication DLO field **LicensePermitNameId** maps to the AuthorizationApplication DMO Object **PartyBusinessLicenseId** field.
* The BusinessLicenseApplication DLO field **CreatedDate** maps to the AuthorizationApplication DMO Object **CreatedDateTime** field.

## Mappings to the Application DMO Object
The BusinessLicenseApplication DLO is mapped to the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-applicationdmo-dmo.md).


![Mapping diagram for BusinessLicenseApplication DLO to Application DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/BusinessLicenseApplication_to_ApplicationDmo_def_v3.svg '{"class": "image-lg"}')
* The BusinessLicenseApplication DLO field **AccountId** maps to the Application DMO Object **AccountId** field.
* The BusinessLicenseApplication DLO field **AmountPaid** maps to the Application DMO Object **AmountPaid** field.
* The BusinessLicenseApplication DLO field **ApplicationCategory** maps to the Application DMO Object **ApplicationTier** field.
* The BusinessLicenseApplication DLO field **AppliedDate** maps to the Application DMO Object **AppliedDateTime** field.
* The BusinessLicenseApplication DLO field **ApprovedDate** maps to the Application DMO Object **ApprovedDateTime** field.
* The BusinessLicenseApplication DLO field **Category** maps to the Application DMO Object **ApplicationCategory** field.
* The BusinessLicenseApplication DLO field **DataSource** maps to the Application DMO Object **DataSourceId** field.
* The BusinessLicenseApplication DLO field **Name** maps to the Application DMO Object **NameInterfaceField** field.
* The BusinessLicenseApplication DLO field **DataSourceObject** maps to the Application DMO Object **DataSourceObjectId** field.
* The BusinessLicenseApplication DLO field **Description** maps to the Application DMO Object **Description** field.
* The BusinessLicenseApplication DLO field **Id** maps to the Application DMO Object **AuthorizationApplicationId** field.
* The BusinessLicenseApplication DLO field **Id** maps to the Application DMO Object **Id** field.
* The BusinessLicenseApplication DLO field **PaymentDate** maps to the Application DMO Object **PaymentDate** field.
* The BusinessLicenseApplication DLO field **PrimaryOwnerId** maps to the Application DMO Object **AccountContactId** field.
* The BusinessLicenseApplication DLO field **RequirementsCompleteDate** maps to the Application DMO Object **RequirementsCompleteDateTime** field.
* The BusinessLicenseApplication DLO field **Status** maps to the Application DMO Object **ApplicationStatus** field.
* The BusinessLicenseApplication DLO field **WasReturned** maps to the Application DMO Object **WasReturned** field.
