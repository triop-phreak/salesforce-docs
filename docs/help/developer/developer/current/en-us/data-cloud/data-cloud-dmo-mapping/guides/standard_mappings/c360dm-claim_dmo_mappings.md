---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45007dcebc00d9ca6a45fa2cc5f6dc1a82ac448793cb17ff477678277fd31205
title: Claim DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-claim_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-claim_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 530cb43e0c80afd9e9092710b0daed5e6129c1544dca836ae9c605ffa0916173
products:
  - Data 360
---
# Claim DLO Mappings

The Claim object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Claim](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Claim_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Claim DMO Object
The Claim DLO is mapped to the [Claim DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-claimdmo-dmo.md).


![Mapping diagram for Claim DLO to Claim DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Claim_to_ClaimDmo_def_v3.svg '{"class": "image-lg"}')
* The Claim DLO field **ActualAmount** maps to the Claim DMO Object **BilledAmount** field.
* The Claim DLO field **ApprovedAmount** maps to the Claim DMO Object **ApprovedAmount** field.
* The Claim DLO field **AssessmentDate** maps to the Claim DMO Object **AssessmentDateTime** field.
* The Claim DLO field **DataSource** maps to the Claim DMO Object **DataSourceId** field.
* The Claim DLO field **DataSourceObject** maps to the Claim DMO Object **DataSourceObjectId** field.
* The Claim DLO field **Id** maps to the Claim DMO Object **Id** field.
* The Claim DLO field **LossType** maps to the Claim DMO Object **LossType** field.
* The Claim DLO field **Name** maps to the Claim DMO Object **NameInterfaceField** field.
* The Claim DLO field **Status** maps to the Claim DMO Object **StatusId** field.
* The Claim DLO field **Summary** maps to the Claim DMO Object **SummaryText** field.
* The Claim DLO field **IsClaimClosed** maps to the Claim DMO Object **IsClosed** field.
* The Claim DLO field **LastModifiedDate** maps to the Claim DMO Object **LastModifiedDateTime** field.
* The Claim DLO field **CreatedDate** maps to the Claim DMO Object **CreatedDate** field.
* The Claim DLO field **ClaimReasonType** maps to the Claim DMO Object **ReasonType** field.
* The Claim DLO field **FinalizedDate** maps to the Claim DMO Object **FinalizedDateTime** field.
* The Claim DLO field **OwnerId** maps to the Claim DMO Object **OwnerId** field.
* The Claim DLO field **AccountId** maps to the Claim DMO Object **ClaimClaimantIdAccountId** field.
