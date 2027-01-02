---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 671829b4b35ed1db07b4a2cfa8f56a5b01d2ae9d89ca7b99f804a3a0c266691e
title: Quote DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-quote_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-quote_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66a48040276ef92cef2100b377d1c0ba52a31116b46fb3bd39b00b0768bbde2f
products:
  - Data 360
---
# Quote DLO Mappings

The Quote object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Quote](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Quote_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Quote DMO Object
The Quote DLO is mapped to the [Quote DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-quotedmo-dmo.md).


![Mapping diagram for Quote DLO to Quote DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Quote_to_QuoteDmo_def_v3.svg '{"class": "image-lg"}')
* The Quote DLO field **Id** maps to the Quote DMO Object **Id** field.
* The Quote DLO field **QuoteNumber** maps to the Quote DMO Object **QuoteNumber** field.
* The Quote DLO field **Status** maps to the Quote DMO Object **QuoteStatusCategory** field.
* The Quote DLO field **CreatedDate** maps to the Quote DMO Object **CreatedDate** field.
* The Quote DLO field **LastModifiedDate** maps to the Quote DMO Object **LastModifiedDateTime** field.
* The Quote DLO field **DataSourceObject** maps to the Quote DMO Object **DataSourceObjectId** field.
* The Quote DLO field **DataSource** maps to the Quote DMO Object **DataSourceId** field.
* The Quote DLO field **OwnerId** maps to the Quote DMO Object **QuoteOwnerUserId** field.
* The Quote DLO field **Name** maps to the Quote DMO Object **NameInterfaceField** field.
* The Quote DLO field **AccountId** maps to the Quote DMO Object **CustomerAccountId** field.
* The Quote DLO field **OpportunityId** maps to the Quote DMO Object **OpportunityId** field.
* The Quote DLO field **SfdcOrganizationId** maps to the Quote DMO Object **InternalOrganizationId** field.
* The Quote DLO field **cdp_sys_record_currency** maps to the Quote DMO Object **cdp_sys_record_currency** field.
