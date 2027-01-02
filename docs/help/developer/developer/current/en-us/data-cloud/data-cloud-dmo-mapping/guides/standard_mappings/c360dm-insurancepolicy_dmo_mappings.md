---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1781b7d27756b7d66440c607d5265e362716bcf7d3a386c5f9edc14472490b18
title: InsurancePolicy DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-insurancepolicy_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-insurancepolicy_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9748f1943acfa6d6237037869f1155c16e8bb41ef4c09b00e9dc23d1b47a6f3c
products:
  - Data 360
---
# InsurancePolicy DLO Mappings

The InsurancePolicy object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for InsurancePolicy](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/InsurancePolicy_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the InsurancePolicy DMO Object
The InsurancePolicy DLO is mapped to the [InsurancePolicy DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-insurancepolicydmo-dmo.md).


![Mapping diagram for InsurancePolicy DLO to InsurancePolicy DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/InsurancePolicy_to_InsurancePolicyDmo_def_v3.svg '{"class": "image-lg"}')
* The InsurancePolicy DLO field **CancellationDate** maps to the InsurancePolicy DMO Object **CancellationDateTime** field.
* The InsurancePolicy DLO field **CurrentDueAmount** maps to the InsurancePolicy DMO Object **CurrentDueAmount** field.
* The InsurancePolicy DLO field **DataSource** maps to the InsurancePolicy DMO Object **DataSourceId** field.
* The InsurancePolicy DLO field **DataSourceObject** maps to the InsurancePolicy DMO Object **DataSourceObjectId** field.
* The InsurancePolicy DLO field **DateRenewed** maps to the InsurancePolicy DMO Object **RenewalDateTime** field.
* The InsurancePolicy DLO field **EffectiveDate** maps to the InsurancePolicy DMO Object **EffectiveDateTime** field.
* The InsurancePolicy DLO field **ExpirationDate** maps to the InsurancePolicy DMO Object **ExpirationDateTime** field.
* The InsurancePolicy DLO field **GrossWrittenPremium** maps to the InsurancePolicy DMO Object **GrossWrittenPremiumAmount** field.
* The InsurancePolicy DLO field **Id** maps to the InsurancePolicy DMO Object **Id** field.
* The InsurancePolicy DLO field **IsRenewedPolicyFormula** maps to the InsurancePolicy DMO Object **IsRenewedPolicy** field.
* The InsurancePolicy DLO field **Name** maps to the InsurancePolicy DMO Object **InsurancePolicyNumber** field.
* The InsurancePolicy DLO field **NameInsuredId** maps to the InsurancePolicy DMO Object **PrimaryInsuredId** field.
* The InsurancePolicy DLO field **PolicyName** maps to the InsurancePolicy DMO Object **NameInterfaceField** field.
* The InsurancePolicy DLO field **PremiumAmount** maps to the InsurancePolicy DMO Object **PremiumAmount** field.
* The InsurancePolicy DLO field **PremiumFrequency** maps to the InsurancePolicy DMO Object **PremiumFrequency** field.
* The InsurancePolicy DLO field **PremiumPaymentType** maps to the InsurancePolicy DMO Object **PremiumPaymentType** field.
* The InsurancePolicy DLO field **ProducerId** maps to the InsurancePolicy DMO Object **PrimaryProducerId** field.
* The InsurancePolicy DLO field **RenewalDate** maps to the InsurancePolicy DMO Object **NextRenewalDateTime** field.
* The InsurancePolicy DLO field **RenewedFromPolicyId** maps to the InsurancePolicy DMO Object **PriorInsurancePolicy** field.
* The InsurancePolicy DLO field **Status** maps to the InsurancePolicy DMO Object **InsurancePolicyStatus** field.
* The InsurancePolicy DLO field **TotalCommissionAmount** maps to the InsurancePolicy DMO Object **TotalCommissionAmount** field.
* The InsurancePolicy DLO field **TotalStandardAmount** maps to the InsurancePolicy DMO Object **TotalStandardAmount** field.
* The InsurancePolicy DLO field **TotalSumInsured** maps to the InsurancePolicy DMO Object **InsuredAmount** field.
* The InsurancePolicy DLO field **TotalTermFeeAmount** maps to the InsurancePolicy DMO Object **TotalTermFeeAmount** field.
* The InsurancePolicy DLO field **TotalTermPremiumAmount** maps to the InsurancePolicy DMO Object **TotalTermPremiumAmount** field.
* The InsurancePolicy DLO field **TotalTermTaxAmount** maps to the InsurancePolicy DMO Object **TotalTermTaxAmount** field.
