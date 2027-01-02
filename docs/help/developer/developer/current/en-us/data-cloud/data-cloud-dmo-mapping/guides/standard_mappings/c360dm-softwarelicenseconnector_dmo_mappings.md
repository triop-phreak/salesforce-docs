---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d37fed4e162f225076f8cb9a818ba2aba019fa34c96efa0f018e7e74dd2a46f
title: SoftwareLicenseConnector DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-softwarelicenseconnector_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-softwarelicenseconnector_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31174e4c7a3aff3fde65a8e595d0d746374477b4817d5c961a9daa234fefd719
products:
  - Data 360
---
# SoftwareLicenseConnector DLO Mappings

The SoftwareLicenseConnector object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for SoftwareLicenseConnector](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/SoftwareLicenseConnector_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the StagedSoftwareLicense DMO Object
The SoftwareLicenseConnector DLO is mapped to the [StagedSoftwareLicense DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-stagedsoftwarelicensedmo-dmo.md).


![Mapping diagram for SoftwareLicenseConnector DLO to StagedSoftwareLicense DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/SoftwareLicenseConnector_to_StagedSoftwareLicenseDmo_def_v3.svg '{"class": "image-lg"}')
* The SoftwareLicenseConnector DLO field **Annual_Contract_Value** maps to the StagedSoftwareLicense DMO Object **AnnualContractValueAmt** field.
* The SoftwareLicenseConnector DLO field **AvailableQuantity** maps to the StagedSoftwareLicense DMO Object **AvailableQuantity** field.
* The SoftwareLicenseConnector DLO field **BillingAccountName** maps to the StagedSoftwareLicense DMO Object **BillingAccountName** field.
* The SoftwareLicenseConnector DLO field **BillingFrequencyType** maps to the StagedSoftwareLicense DMO Object **BillingFrequencyType** field.
* The SoftwareLicenseConnector DLO field **CnsmpLimitTimePeriodType** maps to the StagedSoftwareLicense DMO Object **CnsmpLimitTimePeriodType** field.
* The SoftwareLicenseConnector DLO field **ComplianceStateType** maps to the StagedSoftwareLicense DMO Object **ComplianceStateType** field.
* The SoftwareLicenseConnector DLO field **ConsumedQuantity** maps to the StagedSoftwareLicense DMO Object **ConsumedQuantity** field.
* The SoftwareLicenseConnector DLO field **Cost_Per_Unit** maps to the StagedSoftwareLicense DMO Object **CostPerUnitAmt** field.
* The SoftwareLicenseConnector DLO field **ConsumptionLimitNbr** maps to the StagedSoftwareLicense DMO Object **ConsumptionLimitNbr** field.
* The SoftwareLicenseConnector DLO field **ConsumptionUnit** maps to the StagedSoftwareLicense DMO Object **ConsumptionUnit** field.
* The SoftwareLicenseConnector DLO field **CreatedDateTime** maps to the StagedSoftwareLicense DMO Object **CreatedDateTime** field.
* The SoftwareLicenseConnector DLO field **DataSourceObject** maps to the StagedSoftwareLicense DMO Object **DataSourceObjectId** field.
* The SoftwareLicenseConnector DLO field **DataSource** maps to the StagedSoftwareLicense DMO Object **DataSourceId** field.
* The SoftwareLicenseConnector DLO field **EndDate** maps to the StagedSoftwareLicense DMO Object **EndDate** field.
* The SoftwareLicenseConnector DLO field **EntpLicenseAgreeScopeText** maps to the StagedSoftwareLicense DMO Object **EntpLicenseAgreeScopeText** field.
* The SoftwareLicenseConnector DLO field **Id** maps to the StagedSoftwareLicense DMO Object **Id** field.
* The SoftwareLicenseConnector DLO field **HasDowngradeRights** maps to the StagedSoftwareLicense DMO Object **HasDowngradeRights** field.
* The SoftwareLicenseConnector DLO field **IsAutoRenewal** maps to the StagedSoftwareLicense DMO Object **IsAutoRenewal** field.
* The SoftwareLicenseConnector DLO field **IsEntpLicenseAgreement** maps to the StagedSoftwareLicense DMO Object **IsEntpLicenseAgreement** field.
* The SoftwareLicenseConnector DLO field **ItOwnerName** maps to the StagedSoftwareLicense DMO Object **ItOwnerName** field.
* The SoftwareLicenseConnector DLO field **LicenseExternalIdentifier** maps to the StagedSoftwareLicense DMO Object **LicenseExternalIdentifier** field.
* The SoftwareLicenseConnector DLO field **LicenseModelType** maps to the StagedSoftwareLicense DMO Object **LicenseModelType** field.
* The SoftwareLicenseConnector DLO field **LicenseType** maps to the StagedSoftwareLicense DMO Object **LicenseType** field.
* The SoftwareLicenseConnector DLO field **LicenseUsageType** maps to the StagedSoftwareLicense DMO Object **LicenseUsageType** field.
* The SoftwareLicenseConnector DLO field **ProductExternalIdentifier** maps to the StagedSoftwareLicense DMO Object **ProductExternalIdentifier** field.
* The SoftwareLicenseConnector DLO field **Purchase_Price** maps to the StagedSoftwareLicense DMO Object **PurchasePriceAmt** field.
* The SoftwareLicenseConnector DLO field **PurchasedQuantity** maps to the StagedSoftwareLicense DMO Object **PurchasedQuantity** field.
* The SoftwareLicenseConnector DLO field **QuantityMetricType** maps to the StagedSoftwareLicense DMO Object **LicenseMetricType** field.
* The SoftwareLicenseConnector DLO field **RenewalNoticePeriodList** maps to the StagedSoftwareLicense DMO Object **RenewalNoticePeriodList** field.
* The SoftwareLicenseConnector DLO field **RenewalNoticePeriodUnit** maps to the StagedSoftwareLicense DMO Object **RenewalNoticePeriodUnit** field.
* The SoftwareLicenseConnector DLO field **SoftwareEditionName** maps to the StagedSoftwareLicense DMO Object **SoftwareEditionName** field.
* The SoftwareLicenseConnector DLO field **SoftwareLicenseKey** maps to the StagedSoftwareLicense DMO Object **SoftwareLicenseKey** field.
* The SoftwareLicenseConnector DLO field **SoftwareManufacturerName** maps to the StagedSoftwareLicense DMO Object **SoftwareManufacturerName** field.
* The SoftwareLicenseConnector DLO field **SoftwareName** maps to the StagedSoftwareLicense DMO Object **SoftwareName** field.
* The SoftwareLicenseConnector DLO field **SoftwarePublisherName** maps to the StagedSoftwareLicense DMO Object **SoftwarePublisherName** field.
* The SoftwareLicenseConnector DLO field **SoftwareVersionName** maps to the StagedSoftwareLicense DMO Object **SoftwareVersionName** field.
* The SoftwareLicenseConnector DLO field **SourceType** maps to the StagedSoftwareLicense DMO Object **SourceType** field.
* The SoftwareLicenseConnector DLO field **StartDate** maps to the StagedSoftwareLicense DMO Object **StartDate** field.
* The SoftwareLicenseConnector DLO field **SupportEndDate** maps to the StagedSoftwareLicense DMO Object **SupportEndDate** field.
* The SoftwareLicenseConnector DLO field **TenantUrl** maps to the StagedSoftwareLicense DMO Object **TenantUrl** field.
* The SoftwareLicenseConnector DLO field **TotalContractValue** maps to the StagedSoftwareLicense DMO Object **TotalContractValueAmt** field.
* The SoftwareLicenseConnector DLO field **cdp_sys_record_currency** maps to the StagedSoftwareLicense DMO Object **cdp_sys_record_currency** field.
