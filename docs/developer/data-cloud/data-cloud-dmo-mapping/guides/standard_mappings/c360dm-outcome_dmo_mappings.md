---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e06d73248541696d581553ef6759ccf1ddc1184be70c333338c07a8bf2bf88f
title: Outcome DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-outcome_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-outcome_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2f27b54ad18d2ca7c6082af7ec94de38972f11346a5c9911a13e337e946e25a
products:
  - Data 360
---
# Outcome DLO Mappings

The Outcome object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Outcome](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Outcome_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the OutcomeIntent DMO Object
The Outcome DLO is mapped to the [OutcomeIntent DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-outcomeintentdmo-dmo.md).


![Mapping diagram for Outcome DLO to OutcomeIntent DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Outcome_to_OutcomeIntentDmo_def_v3.svg '{"class": "image-lg"}')
* The Outcome DLO field **Id** maps to the OutcomeIntent DMO Object **Id** field.
* The Outcome DLO field **IntendedDirection** maps to the OutcomeIntent DMO Object **IntendedDirection** field.
* The Outcome DLO field **Name** maps to the OutcomeIntent DMO Object **NameInterfaceField** field.
* The Outcome DLO field **Status** maps to the OutcomeIntent DMO Object **OutcomeStatus** field.
* The Outcome DLO field **Term** maps to the OutcomeIntent DMO Object **OutcomeTerm** field.
* The Outcome DLO field **SourceName** maps to the OutcomeIntent DMO Object **SourceName** field.
