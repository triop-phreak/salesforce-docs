---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21b20515dc24bb740814c76cefd95f28cb598a9690c8472b7b76895b2eba6422
title: PlanBenefit DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-planbenefit_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-planbenefit_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9681c24d3a754313b4943fa19750c07cac79fc41fc9fb290222e19bb352244e
products:
  - Data 360
---
# PlanBenefit DLO Mappings

The PlanBenefit object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for PlanBenefit](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PlanBenefit_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the PlanBenefit DMO Object
The PlanBenefit DLO is mapped to the [PlanBenefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-planbenefitdmo-dmo.md).


![Mapping diagram for PlanBenefit DLO to PlanBenefit DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PlanBenefit_to_PlanBenefitDmo_def_v3.svg '{"class": "image-lg"}')
* The PlanBenefit DLO field **BenefitEffectiveDate** maps to the PlanBenefit DMO Object **CommunicationEffectiveDate** field.
* The PlanBenefit DLO field **BenefitNotes** maps to the PlanBenefit DMO Object **BenefitNoteText** field.
* The PlanBenefit DLO field **CoinsuranceNotes** maps to the PlanBenefit DMO Object **CoinsuranceNoteText** field.
* The PlanBenefit DLO field **CopayNotes** maps to the PlanBenefit DMO Object **CopayNoteText** field.
* The PlanBenefit DLO field **DataSourceObject** maps to the PlanBenefit DMO Object **DataSourceObjectId** field.
* The PlanBenefit DLO field **DataSource** maps to the PlanBenefit DMO Object **DataSourceId** field.
* The PlanBenefit DLO field **DeductibleNotes** maps to the PlanBenefit DMO Object **DeductibleNoteText** field.
* The PlanBenefit DLO field **DocumentLocation** maps to the PlanBenefit DMO Object **DocumentLocation** field.
* The PlanBenefit DLO field **EffectiveFromDate** maps to the PlanBenefit DMO Object **EffectiveFromDate** field.
* The PlanBenefit DLO field **EffectiveToDate** maps to the PlanBenefit DMO Object **EffectiveToDate** field.
* The PlanBenefit DLO field **EmergencyDepartmentCopay** maps to the PlanBenefit DMO Object **EmergencyDepartmentCopayAmount** field.
* The PlanBenefit DLO field **FamilyInNetworkDeductible** maps to the PlanBenefit DMO Object **InNetworkFamilyDeductibleAmount** field.
* The PlanBenefit DLO field **FamilyInNetworkOutofPocket** maps to the PlanBenefit DMO Object **InNetworkFamilyOutofPocketAmount** field.
* The PlanBenefit DLO field **FamilyOutofNetworkDeductible** maps to the PlanBenefit DMO Object **OutofNetworkFamilyDeductibleAmount** field.
* The PlanBenefit DLO field **FamilyOutofNetworkOutofPocket** maps to the PlanBenefit DMO Object **OutofNetworkFamilyOutofPocketAmount** field.
* The PlanBenefit DLO field **Id** maps to the PlanBenefit DMO Object **Id** field.
* The PlanBenefit DLO field **InNetworkCoinsuranceAmount** maps to the PlanBenefit DMO Object **InNetworkCoinsuranceAmount** field.
* The PlanBenefit DLO field **InNetworkCoinsurancePercentage** maps to the PlanBenefit DMO Object **InNetworkCoinsurancePercent** field.
* The PlanBenefit DLO field **InNetworkLifetimeMaximum** maps to the PlanBenefit DMO Object **InNetworkLifetimeMembershipMaxAmt** field.
* The PlanBenefit DLO field **IndividualInNetworkDeductible** maps to the PlanBenefit DMO Object **InNetworkIndividualDeductibleAmount** field.
* The PlanBenefit DLO field **IndividualInNetworkOutofPocket** maps to the PlanBenefit DMO Object **InNtwkIndividualOutofPocketAmt** field.
* The PlanBenefit DLO field **IndividualOutofNetworkDeductible** maps to the PlanBenefit DMO Object **OutofNtwkIndividualDeductibleAmt** field.
* The PlanBenefit DLO field **IndividualOutofNetworkOutofPocket** maps to the PlanBenefit DMO Object **OutofNtwkIndividualOutofPocketAmt** field.
* The PlanBenefit DLO field **LifetimeMaximumNotes** maps to the PlanBenefit DMO Object **MaximumLifetimeMembershipNoteText** field.
* The PlanBenefit DLO field **Name** maps to the PlanBenefit DMO Object **NameInterfaceField** field.
* The PlanBenefit DLO field **OutofNetworkCoinsuranceAmount** maps to the PlanBenefit DMO Object **OutofNetworkCoinsuranceAmount** field.
* The PlanBenefit DLO field **OutofNetworkCoinsurancePercentage** maps to the PlanBenefit DMO Object **OutofNetworkCoinsurancePercent** field.
* The PlanBenefit DLO field **OutofNetworkLifetimeMaximum** maps to the PlanBenefit DMO Object **OutofNtwkMaxLifetimeMembershipAmt** field.
* The PlanBenefit DLO field **OutofPocketNotes** maps to the PlanBenefit DMO Object **OutofPocketNoteText** field.
* The PlanBenefit DLO field **PrimaryCareCopay** maps to the PlanBenefit DMO Object **PrimaryCareCopayAmount** field.
* The PlanBenefit DLO field **PurchaserPlanId** maps to the PlanBenefit DMO Object **PurchaserPlanId** field.
* The PlanBenefit DLO field **SourceSystemModified** maps to the PlanBenefit DMO Object **SourceSystemModified** field.
* The PlanBenefit DLO field **SourceSystem** maps to the PlanBenefit DMO Object **SourceSystemName** field.
* The PlanBenefit DLO field **SpecialistCopay** maps to the PlanBenefit DMO Object **SpecialistCopayAmount** field.
* The PlanBenefit DLO field **Status** maps to the PlanBenefit DMO Object **PlanBenefitStatus** field.
* The PlanBenefit DLO field **UrgentCareCopay** maps to the PlanBenefit DMO Object **UrgentCareCopayAmount** field.
