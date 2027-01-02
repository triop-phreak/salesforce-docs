---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64961e0b5abc4c18da1df76bafa7a655fce3ba7ba7a152be72c60b4237662775
title: FundingDisbursement DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-fundingdisbursement_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-fundingdisbursement_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef8bdfebdcc5d2bcc230909076c26eb216bb5d52900a01be334687734481f788
products:
  - Data 360
---
# FundingDisbursement DLO Mappings

The FundingDisbursement object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for FundingDisbursement](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FundingDisbursement_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the FundingAwardDisbursement DMO Object
The FundingDisbursement DLO is mapped to the [FundingAwardDisbursement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-fundingawarddisbursementdmo-dmo.md).


![Mapping diagram for FundingDisbursement DLO to FundingAwardDisbursement DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FundingDisbursement_to_FundingAwardDisbursementDmo_def_v3.svg '{"class": "image-lg"}')
* The FundingDisbursement DLO field **Amount** maps to the FundingAwardDisbursement DMO Object **Amount** field.
* The FundingDisbursement DLO field **DisbursementDate** maps to the FundingAwardDisbursement DMO Object **DisbursementDateTime** field.
* The FundingDisbursement DLO field **DisbursementName** maps to the FundingAwardDisbursement DMO Object **DisbursementName** field.
* The FundingDisbursement DLO field **FundingAwardId** maps to the FundingAwardDisbursement DMO Object **FundingAwardId** field.
* The FundingDisbursement DLO field **Id** maps to the FundingAwardDisbursement DMO Object **Id** field.
* The FundingDisbursement DLO field **Name** maps to the FundingAwardDisbursement DMO Object **NameInterfaceField** field.
* The FundingDisbursement DLO field **PaymentMethodType** maps to the FundingAwardDisbursement DMO Object **PaymentMethodType** field.
* The FundingDisbursement DLO field **ScheduledDate** maps to the FundingAwardDisbursement DMO Object **ScheduledDateTime** field.
* The FundingDisbursement DLO field **Status** maps to the FundingAwardDisbursement DMO Object **Status** field.
