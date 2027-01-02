---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96610d3a8ce7bbfa6cfd44d02f5a29474ab4f97417225cdd5a59026d703386da
title: Benefit DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-benefit_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-benefit_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50b682d37dbc262e2524ab63c39365f4d06fae989a39de56bd930f32c2130064
products:
  - Data 360
---
# Benefit DLO Mappings

The Benefit object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Benefit](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Benefit_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ProgramBenefit DMO Object
The Benefit DLO is mapped to the [ProgramBenefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-programbenefitdmo-dmo.md).


![Mapping diagram for Benefit DLO to ProgramBenefit DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Benefit_to_ProgramBenefitDmo_def_v3.svg '{"class": "image-lg"}')
* The Benefit DLO field **Id** maps to the ProgramBenefit DMO Object **Id** field.
* The Benefit DLO field **BenefitManagerId** maps to the ProgramBenefit DMO Object **BenefitManagerId** field.
* The Benefit DLO field **BenefitStatus** maps to the ProgramBenefit DMO Object **BenefitStatus** field.
* The Benefit DLO field **BenefitTypeId** maps to the ProgramBenefit DMO Object **BenefitType** field.
* The Benefit DLO field **CurrentYearAssignedQty** maps to the ProgramBenefit DMO Object **CurrentYearAssignedQty** field.
* The Benefit DLO field **CurrentMonthDisbursedQty** maps to the ProgramBenefit DMO Object **CurrentMonthDisbursedQty** field.
* The Benefit DLO field **CurrentYearDisbursedQty** maps to the ProgramBenefit DMO Object **CurrentYearDisbursedQty** field.
* The Benefit DLO field **Description** maps to the ProgramBenefit DMO Object **Description** field.
* The Benefit DLO field **EndDateTime** maps to the ProgramBenefit DMO Object **EndDateTime** field.
* The Benefit DLO field **EnrollmentCount** maps to the ProgramBenefit DMO Object **EnrollmentCount** field.
* The Benefit DLO field **GoalDefinitionId** maps to the ProgramBenefit DMO Object **GoalDefinitionId** field.
* The Benefit DLO field **IsActive** maps to the ProgramBenefit DMO Object **IsActive** field.
* The Benefit DLO field **MaxBenefitAmount** maps to the ProgramBenefit DMO Object **MaximumBenefitAmount** field.
* The Benefit DLO field **MinBenefitAmount** maps to the ProgramBenefit DMO Object **MinimumBenefitAmount** field.
* The Benefit DLO field **Name** maps to the ProgramBenefit DMO Object **NameInterfaceField** field.
* The Benefit DLO field **OwnerId** maps to the ProgramBenefit DMO Object **OwnerId** field.
* The Benefit DLO field **PreviousMonthDisbursedQty** maps to the ProgramBenefit DMO Object **PreviousMonthDisbursedQty** field.
* The Benefit DLO field **PreviousYearAssignedQty** maps to the ProgramBenefit DMO Object **PreviousYearAssignedQty** field.
* The Benefit DLO field **PreviousYearDisbursedQty** maps to the ProgramBenefit DMO Object **PreviousYearDisbursedQty** field.
* The Benefit DLO field **ProgramId** maps to the ProgramBenefit DMO Object **ProgramId** field.
* The Benefit DLO field **StartDateTime** maps to the ProgramBenefit DMO Object **StartDateTime** field.
* The Benefit DLO field **UnitId** maps to the ProgramBenefit DMO Object **UnitOfMeasureId** field.

## Mappings to the LoyaltyBenefit DMO Object
The Benefit DLO is mapped to the [LoyaltyBenefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-loyaltybenefitdmo-dmo.md).


![Mapping diagram for Benefit DLO to LoyaltyBenefit DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Benefit_to_LoyaltyBenefitDmo_def_v3.svg '{"class": "image-lg"}')
* The Benefit DLO field **BenefitTypeId** maps to the LoyaltyBenefit DMO Object **LoyaltyBenefitTypeId** field.
* The Benefit DLO field **CreatedDate** maps to the LoyaltyBenefit DMO Object **CreatedDate** field.
* The Benefit DLO field **DataSource** maps to the LoyaltyBenefit DMO Object **DataSourceId** field.
* The Benefit DLO field **DataSourceObject** maps to the LoyaltyBenefit DMO Object **DataSourceObjectId** field.
* The Benefit DLO field **Id** maps to the LoyaltyBenefit DMO Object **Id** field.
* The Benefit DLO field **IsActive** maps to the LoyaltyBenefit DMO Object **IsActive** field.
* The Benefit DLO field **IsBenefitSelectionAllowed_boolean** maps to the LoyaltyBenefit DMO Object **IsBenefitSelectionAllowed** field.
* The Benefit DLO field **LastModifiedDate** maps to the LoyaltyBenefit DMO Object **LastModifiedDate** field.
* The Benefit DLO field **Name** maps to the LoyaltyBenefit DMO Object **NameInterfaceField** field.
* The Benefit DLO field **PrioritySequence** maps to the LoyaltyBenefit DMO Object **LoayaltyBenefitPriorityNumber** field.
* The Benefit DLO field **Value** maps to the LoyaltyBenefit DMO Object **LoyaltyBenefitValueText** field.

## Mappings to the Benefit DMO Object
The Benefit DLO is mapped to the [Benefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-benefitdmo-dmo.md).


![Mapping diagram for Benefit DLO to Benefit DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Benefit_to_BenefitDmo_def_v3.svg '{"class": "image-lg"}')
* The Benefit DLO field **BenefitStatus** maps to the Benefit DMO Object **BenefitStatus** field.
* The Benefit DLO field **DataSource** maps to the Benefit DMO Object **DataSourceId** field.
* The Benefit DLO field **DataSourceObject** maps to the Benefit DMO Object **DataSourceObjectId** field.
* The Benefit DLO field **Description** maps to the Benefit DMO Object **Description** field.
* The Benefit DLO field **StartDateTime** maps to the Benefit DMO Object **StartDateTime** field.
* The Benefit DLO field **EndDateTime** maps to the Benefit DMO Object **EndDateTime** field.
* The Benefit DLO field **Id** maps to the Benefit DMO Object **Id** field.
* The Benefit DLO field **Name** maps to the Benefit DMO Object **NameInterfaceField** field.
