---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65b5bf7087606f81c5eb272cece6800fe41bf18bdf1b3da33d96781a54a12625
title: MemberPlan DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-memberplan_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-memberplan_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7945f0a97ac1c2082bac810be71752744d0955645d502fe201e95e98679f633e
products:
  - Data 360
---
# MemberPlan DLO Mappings

The MemberPlan object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for MemberPlan](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MemberPlan_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the MemberPlan DMO Object
The MemberPlan DLO is mapped to the [MemberPlan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-memberplandmo-dmo.md).


![Mapping diagram for MemberPlan DLO to MemberPlan DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MemberPlan_to_MemberPlanDmo_def_v3.svg '{"class": "image-lg"}')
* The MemberPlan DLO field **Affiliation** maps to the MemberPlan DMO Object **AffiliationServiceTypeText** field.
* The MemberPlan DLO field **DataSource** maps to the MemberPlan DMO Object **DataSourceId** field.
* The MemberPlan DLO field **DataSourceObject** maps to the MemberPlan DMO Object **DataSourceObjectId** field.
* The MemberPlan DLO field **EffectiveFromDate** maps to the MemberPlan DMO Object **EffectiveFromDate** field.
* The MemberPlan DLO field **EffectiveToDate** maps to the MemberPlan DMO Object **EffectiveToDate** field.
* The MemberPlan DLO field **ExternalIdentifier** maps to the MemberPlan DMO Object **ExternalIdentifier** field.
* The MemberPlan DLO field **GroupNumber** maps to the MemberPlan DMO Object **GroupNumberText** field.
* The MemberPlan DLO field **Id** maps to the MemberPlan DMO Object **Id** field.
* The MemberPlan DLO field **IssuerNumber** maps to the MemberPlan DMO Object **IssuerNumberText** field.
* The MemberPlan DLO field **Last_Verification_Date** maps to the MemberPlan DMO Object **LastVerificationDate** field.
* The MemberPlan DLO field **MemberId** maps to the MemberPlan DMO Object **MemberAccountId** field.
* The MemberPlan DLO field **MemberNumber** maps to the MemberPlan DMO Object **MemberNumber** field.
* The MemberPlan DLO field **Name** maps to the MemberPlan DMO Object **NameInterfaceField** field.
* The MemberPlan DLO field **Notes** maps to the MemberPlan DMO Object **MemberPlanNoteText** field.
* The MemberPlan DLO field **PayerId** maps to the MemberPlan DMO Object **PayerAccountId** field.
* The MemberPlan DLO field **PayerNetworkId** maps to the MemberPlan DMO Object **HealthcarePayerNetworkId** field.
* The MemberPlan DLO field **PlanId** maps to the MemberPlan DMO Object **PurchaserPlanId** field.
* The MemberPlan DLO field **PrimaryCarePhysician** maps to the MemberPlan DMO Object **PrimaryCarePhysicianName** field.
* The MemberPlan DLO field **RelationshipToSubscriber** maps to the MemberPlan DMO Object **RelationshipToSubscriber** field.
* The MemberPlan DLO field **SourceSystem** maps to the MemberPlan DMO Object **SourceSystemName** field.
* The MemberPlan DLO field **SourceSystemModified** maps to the MemberPlan DMO Object **SourceSystemModifiedDate** field.
* The MemberPlan DLO field **Status** maps to the MemberPlan DMO Object **Status** field.
* The MemberPlan DLO field **SubscriberId** maps to the MemberPlan DMO Object **SubscriberId** field.
* The MemberPlan DLO field **VerificationStatus** maps to the MemberPlan DMO Object **VerificationStatus** field.
