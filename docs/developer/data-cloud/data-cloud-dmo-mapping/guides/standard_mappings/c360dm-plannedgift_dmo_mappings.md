---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fcb56202501cbc02193bc19f641b6fa549deb91dc26132a9f41d83d27aedcc4
title: PlannedGift DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-plannedgift_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-plannedgift_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d62112192f1915563695cbe7e6f8e363270c7211a63c3e73fbf2d3e904d7198a
products:
  - Data 360
---
# PlannedGift DLO Mappings

The PlannedGift object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for PlannedGift](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PlannedGift_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the PlannedGift DMO Object
The PlannedGift DLO is mapped to the [PlannedGift DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-plannedgiftdmo-dmo.md).


![Mapping diagram for PlannedGift DLO to PlannedGift DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PlannedGift_to_PlannedGiftDmo_def_v3.svg '{"class": "image-lg"}')
* The PlannedGift DLO field **ActuarialFactor** maps to the PlannedGift DMO Object **ActuarialFactorNumber** field.
* The PlannedGift DLO field **BequestRealizationDateTransformed** maps to the PlannedGift DMO Object **BequestRealizationDate** field.
* The PlannedGift DLO field **CaseId** maps to the PlannedGift DMO Object **CaseId** field.
* The PlannedGift DLO field **ContactId** maps to the PlannedGift DMO Object **ContactId** field.
* The PlannedGift DLO field **DataSourceObject** maps to the PlannedGift DMO Object **DataSourceObjectId** field.
* The PlannedGift DLO field **DataSource** maps to the PlannedGift DMO Object **DataSourceId** field.
* The PlannedGift DLO field **DateReceivedTransformed** maps to the PlannedGift DMO Object **ReceivedDate** field.
* The PlannedGift DLO field **DiscountRate** maps to the PlannedGift DMO Object **DiscountRate** field.
* The PlannedGift DLO field **DonorGiftConceptId** maps to the PlannedGift DMO Object **DonorGiftConceptId** field.
* The PlannedGift DLO field **DonorId** maps to the PlannedGift DMO Object **DonorId** field.
* The PlannedGift DLO field **Expectancy** maps to the PlannedGift DMO Object **ExpectancyYears** field.
* The PlannedGift DLO field **FirstPaymentDateTransformed** maps to the PlannedGift DMO Object **FirstPaymentDate** field.
* The PlannedGift DLO field **GiftAgreementId** maps to the PlannedGift DMO Object **GiftAgreementId** field.
* The PlannedGift DLO field **GiftType** maps to the PlannedGift DMO Object **PlannedGiftType** field.
* The PlannedGift DLO field **Id** maps to the PlannedGift DMO Object **Id** field.
* The PlannedGift DLO field **InvestmentReturnRate** maps to the PlannedGift DMO Object **InvestmentReturnRate** field.
* The PlannedGift DLO field **IsRevocableBoolean** maps to the PlannedGift DMO Object **IsRevocable** field.
* The PlannedGift DLO field **LastValuationDateTransformed** maps to the PlannedGift DMO Object **LastValuationDate** field.
* The PlannedGift DLO field **MaturityDateTransformed** maps to the PlannedGift DMO Object **MaturityDate** field.
* The PlannedGift DLO field **Name** maps to the PlannedGift DMO Object **PlannedGiftName** field.
* The PlannedGift DLO field **NetReturnRate** maps to the PlannedGift DMO Object **NetReturnRate** field.
* The PlannedGift DLO field **OpportunityId** maps to the PlannedGift DMO Object **OpportunityId** field.
* The PlannedGift DLO field **PayoutFrequency** maps to the PlannedGift DMO Object **PayoutFrequency** field.
* The PlannedGift DLO field **PayoutRate** maps to the PlannedGift DMO Object **PayoutRate** field.
* The PlannedGift DLO field **PolicyNumber** maps to the PlannedGift DMO Object **PolicyNumber** field.
* The PlannedGift DLO field **ProbabilityFactor** maps to the PlannedGift DMO Object **GiftProbabilityPercent** field.
* The PlannedGift DLO field **ResiduaryShare** maps to the PlannedGift DMO Object **ResiduarySharePercent** field.
* The PlannedGift DLO field **StartDateTransformed** maps to the PlannedGift DMO Object **StartDate** field.
* The PlannedGift DLO field **Status** maps to the PlannedGift DMO Object **Status** field.
* The PlannedGift DLO field **TermEndDateTransformed** maps to the PlannedGift DMO Object **TermEndDate** field.
* The PlannedGift DLO field **Term** maps to the PlannedGift DMO Object **TermYears** field.
* The PlannedGift DLO field **TermType** maps to the PlannedGift DMO Object **TermType** field.
* The PlannedGift DLO field **TrustName** maps to the PlannedGift DMO Object **TrustName** field.
* The PlannedGift DLO field **TrustType** maps to the PlannedGift DMO Object **TrustType** field.
* The PlannedGift DLO field **UnitsHeld** maps to the PlannedGift DMO Object **UnitsHeldNumber** field.
* The PlannedGift DLO field **AmountReceivedTransformed** maps to the PlannedGift DMO Object **ReceivedAmt** field.
* The PlannedGift DLO field **CurrentValueTransformed** maps to the PlannedGift DMO Object **CurrentValueAmt** field.
* The PlannedGift DLO field **ExpectedAmountTrasnsformed** maps to the PlannedGift DMO Object **ExpectedAmt** field.
* The PlannedGift DLO field **ExpectedEstateValueTransformed** maps to the PlannedGift DMO Object **ExpectedEstateValueAmt** field.
* The PlannedGift DLO field **ExpensesAmountTransformed** maps to the PlannedGift DMO Object **ExpensesAmt** field.
* The PlannedGift DLO field **FaceValueTransformed** maps to the PlannedGift DMO Object **FaceValueAmt** field.
* The PlannedGift DLO field **FutureValueTransformed** maps to the PlannedGift DMO Object **FutureValueAmt** field.
* The PlannedGift DLO field **MarketValueTransformed** maps to the PlannedGift DMO Object **MarketValueAmt** field.
* The PlannedGift DLO field **NetValueTransformed** maps to the PlannedGift DMO Object **NetValueAmt** field.
* The PlannedGift DLO field **PremiumAmountTransformed** maps to the PlannedGift DMO Object **PremiumAmt** field.
* The PlannedGift DLO field **PresentValueTransformed** maps to the PlannedGift DMO Object **PresentValueAmt** field.
* The PlannedGift DLO field **PrincipalAmountTransformed** maps to the PlannedGift DMO Object **PrincipalAmt** field.
* The PlannedGift DLO field **TrusteeFeesTransformed** maps to the PlannedGift DMO Object **TrusteeFeesAmt** field.
* The PlannedGift DLO field **UnitsValueTransformed** maps to the PlannedGift DMO Object **UnitsValueAmt** field.
