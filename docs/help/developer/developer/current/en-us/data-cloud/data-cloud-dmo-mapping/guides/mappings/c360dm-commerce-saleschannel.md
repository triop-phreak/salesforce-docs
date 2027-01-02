---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 031dbc9295f4aac231acff79a8f6b3de96b82a1942c2576bd1e39177c28280be
title: "Commerce: Sales Channel Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-saleschannel.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-saleschannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0346f3151225b7cf7284936940029857b7ebb2c1277058ae467bcb4f125079f6
products:
  - Data 360
---
# Commerce: Sales Channel Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Sales Channel data is the channel used to sell goods. For example, a web store or a retail store.

## DLO to DMO Mapping

These data mappings relate to the SalesChannel object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field             | DLO Field Data Type | DMO          | DMO Field Name     |
| --------------------- | ------------------- | ------------ | ------------------ |
| Id                    | ID                  | SalesChannel | id                 |
| SalesChannelName      | string              | SalesChannel | Name               |
| Description           | textarea            | SalesChannel | Description        |
| Type                  | picklist            | SalesChannel | SalesChannelTypeId |
| TypeCategory          | picklist            | SalesChannel | BusinessModelId    |
| ExternalChannelNumber | string              | SalesChannel | ExternalRecordId   |
