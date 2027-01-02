---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce28c0528280c51eeff665a91f4b03751791eb711f6738029864fa735509c308
title: CoverageType DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-coveragetype_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-coveragetype_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35d10b29017baf273467d471baf3d2e7d5f5672ca179c667920a3c63da3e943b
products:
  - Data 360
---
# CoverageType DLO Mappings

The CoverageType object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for CoverageType](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CoverageType_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the InsuranceCoverageType DMO Object
The CoverageType DLO is mapped to the [InsuranceCoverageType DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-insurancecoveragetypedmo-dmo.md).


![Mapping diagram for CoverageType DLO to InsuranceCoverageType DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CoverageType_to_InsuranceCoverageTypeDmo_def_v3.svg '{"class": "image-lg"}')
* The CoverageType DLO field **BenefitPaymentFrequency** maps to the InsuranceCoverageType DMO Object **CoverageBenefitPaymentFrequency** field.
* The CoverageType DLO field **CategoryCode** maps to the InsuranceCoverageType DMO Object **ExternalCategoryIdentifier** field.
* The CoverageType DLO field **CategoryGroup** maps to the InsuranceCoverageType DMO Object **CoverageCategoryGroup** field.
* The CoverageType DLO field **CategoryGroupType** maps to the InsuranceCoverageType DMO Object **CoverageCategoryGroupType** field.
* The CoverageType DLO field **CategoryGroupTypeValue** maps to the InsuranceCoverageType DMO Object **CoverageCategoryGroupTypeValue** field.
* The CoverageType DLO field **Category** maps to the InsuranceCoverageType DMO Object **CoverageCategory** field.
* The CoverageType DLO field **CoverageCode** maps to the InsuranceCoverageType DMO Object **ExternalCoverageIdentifier** field.
* The CoverageType DLO field **CreatedById** maps to the InsuranceCoverageType DMO Object **CreatedById** field.
* The CoverageType DLO field **CreatedDate** maps to the InsuranceCoverageType DMO Object **CreatedDate** field.
* The CoverageType DLO field **DataSource** maps to the InsuranceCoverageType DMO Object **DataSourceId** field.
* The CoverageType DLO field **DataSourceObject** maps to the InsuranceCoverageType DMO Object **DataSourceObjectId** field.
* The CoverageType DLO field **DeathBenefitOptionType** maps to the InsuranceCoverageType DMO Object **DeathBenefitOptionType** field.
* The CoverageType DLO field **DeductibleAmount** maps to the InsuranceCoverageType DMO Object **DeductibleAmount** field.
* The CoverageType DLO field **Description** maps to the InsuranceCoverageType DMO Object **Description** field.
* The CoverageType DLO field **Discount** maps to the InsuranceCoverageType DMO Object **DiscountAmount** field.
* The CoverageType DLO field **EffectiveDate** maps to the InsuranceCoverageType DMO Object **EffectiveDateTime** field.
* The CoverageType DLO field **ExpirationDate** maps to the InsuranceCoverageType DMO Object **ExpirationDateTime** field.
* The CoverageType DLO field **Id** maps to the InsuranceCoverageType DMO Object **Id** field.
* The CoverageType DLO field **IncomeOptionType** maps to the InsuranceCoverageType DMO Object **IncomeOptionType** field.
* The CoverageType DLO field **LastModifiedById** maps to the InsuranceCoverageType DMO Object **LastModifiedById** field.
* The CoverageType DLO field **LastModifiedDate** maps to the InsuranceCoverageType DMO Object **LastModifiedDate** field.
* The CoverageType DLO field **LimitAmount** maps to the InsuranceCoverageType DMO Object **LimitAmount** field.
* The CoverageType DLO field **LimitDateTimeToDate** maps to the InsuranceCoverageType DMO Object **LimitDate** field.
* The CoverageType DLO field **LimitPercentage** maps to the InsuranceCoverageType DMO Object **LimitPercent** field.
* The CoverageType DLO field **LimitRange** maps to the InsuranceCoverageType DMO Object **CoverageLimitRange** field.
* The CoverageType DLO field **Name** maps to the InsuranceCoverageType DMO Object **NameInterfaceField** field.
* The CoverageType DLO field **PremiumAmount** maps to the InsuranceCoverageType DMO Object **PremiumAmount** field.
* The CoverageType DLO field **SourceSystemIdentifier** maps to the InsuranceCoverageType DMO Object **ExternalRecordId** field.
* The CoverageType DLO field **SourceSystem** maps to the InsuranceCoverageType DMO Object **ExternalSourceId** field.
