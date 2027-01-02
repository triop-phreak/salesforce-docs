---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 075eddbdba989de8bc064c52a1b9675bb2a6633444caf5a062dcf655aa6c13ae
title: Account DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/data-cloud-mappings/c360dm-account-dmo-mappings.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/c360dm-account-dmo-mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d9a56d4e58f5e64baeb119f4f77a8df29b73559414687c1c4cd27a22bfb3464
products:
  - Consumer Goods
---

# Account DLO Mappings

The Account object is a standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

## Mappings to the Account DMO Object

The Account DLO is mapped to the Account DMO.

-   The Account DLO field **AccountNumber** maps to the Account DMO Object **Number** field.
-   The Account DLO field **AccountSource** maps to the Account DMO Object **AccountSource** field.
-   The Account DLO field **AnnualRevenue** maps to the Account DMO Object **AnnualRevenueAmount** field.
-   The Account DLO field **cgcloud_Account_Email_c** maps to the Account DMO Object **ContactPointEmailId** field.
-   The Account DLO field **cgcloud_ExternalId_c** maps to the Account DMO Object **ExternalRecordId** field.
-   The Account DLO field **cgcloud_Name_2_c** maps to the Account DMO Object **AlternateName** field.
-   The Account DLO field **cgcloud_Sales_Org_c** maps to the Account DMO Object **BusinessUnitId** field.
-   The Account DLO field **CreatedDate** maps to the Account DMO Object **CreatedDate** field.
-   The Account DLO field **DataSource** maps to the Account DMO Object **DataSourceId** field.
-   The Account DLO field **DataSourceObject** maps to the Account DMO Object **DataSourceObjectId** field.
-   The Account DLO field **Description** maps to the Account DMO Object **Description** field.
-   The Account DLO field **Fax** maps to the Account DMO Object **FaxPhoneId** field.
-   The Account DLO field **Id** maps to the Account DMO Object **Id** field.
-   The Account DLO field **Industry** maps to the Account DMO Object **PrimaryIndustry** field.
-   The Account DLO field **LastActivityDate** maps to the Account DMO Object **LastActivityDate** field.
-   The Account DLO field **LastModifiedById** maps to the Account DMO Object **LastModifiedById** field.
-   The Account DLO field **LastModifiedDate** maps to the Account DMO Object **LastModifiedDate** field.
-   The Account DLO field **Name** maps to the Account DMO Object **NameInterfaceField** field.
-   The Account DLO field **NumberOfEmployees** maps to the Account DMO Object **EmployeeCount** field.
-   The Account DLO field **Phone** maps to the Account DMO Object **SalesPhoneId** field.
-   The Account DLO field **PhotoUrl** maps to the Account DMO Object **ProfileImageUrl** field.
-   The Account DLO field **Type** maps to the Account DMO Object **AccountTypeId** field.
-   The Account DLO field **Website** maps to the Account DMO Object **WebsiteAddr** field.

## Mappings to the Account Relationship DMO Object

The Account DLO is mapped to the Account Relationship DMO.

-   The Account DLO field **DataSource** maps to the Account Relationship DMO Object **DataSourceId** field.
-   The Account DLO field **DataSourceObject** maps to the Account Relationship DMO Object **DataSourceObjectId** field.
-   The Account DLO field **Id** maps to the Account Relationship DMO Object **Id** field.
-   The Account DLO field **Id** maps to the Account Relationship DMO Object **RelatedAccountId** field.
-   The Account DLO field **ParentId** maps to the Account Relationship DMO Object **AccountId** field.

