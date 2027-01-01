---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6785f018af01e4450b208b3bdfcfb85c5ab9cc6a0b0fc57a973042e3067f3da
title: Copy Field Enrichment Matching
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_copy_field_enrichment_matching.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_copy_field_enrichment_matching.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57e1e83b0402984537d4cb14fa2ffd86385d081dd38940be6dd6ae6800126818
description: Copy Field enrichments enhance the records in your org by adding data from other data sources. To avoid returning data that isn’t relevant to the records in your org, the enrichment matches data from your org to data in Data Cloud. How the data is matched determines what data is returned.
products:
  - Data 360
release: "264"
---
# Copy Field Enrichment Matching

Copy Field enrichments enhance the records in your org by adding data from other data sources. To avoid returning data that isn’t relevant to the records in your org, the enrichment matches data from your org to data in Data Cloud. How the data is matched determines what data is returned.

## Linking Fields

To match records in your org to data in Data Cloud, enrichments use associations to other objects. To create the associations used by copy field enrichments, create a Unified Individual or Unified Account object.

![Fields are linked through their relationship to a unified object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_enrichment_matching_link_table.png)

## Copy Field Matching

Copy field enrichments match records differently, depending on which ID matching type and object you select.

![Enrichment matching logic uses unified link table objects and lookup relationships](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_enrichment_matching_logic.png)

## Example: Copying a Nickname field via the Primary Key

If Data Cloud has a Nickname field on the Individual DMO, you can copy data for any individuals that match the primary key values for the Contact object in your org

![Match on primary key](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_enrichment_matching_logic_pink.png)

## Example: Copying a Mileage field from a Calculated Insight Object via an Individual DMO or Account DMO Lookup

If you have a calculated insight object that has a relationship with an Individual DMO or Account DMO on its dimension, you can use that relationship to match records for individuals that have the same primary key as a Contact object in your org.

![Match on Individual or Account Lookup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_enrichment_matching_logic_blue.png)

## Example: Copying a Mileage Field from a Calculated Insight Object via a Unified Individual DMO or Unified Account DMO Lookup

If you have a calculated insight object that has a relationship with a Unified Individual DMO or a Unified Account DMO on its dimension, you can use that relationship to match records for individuals that have the same primary key as a Contact object in your org.

![Match a CIO on unified object lookup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_enrichment_matching_logic_green_cio.png)

## Example: Copying a Nickname from a Unified DMO

If you have a Unified Individual DMO, you can use the Unified Link Individual DMO to match the UID for the Data Cloud object and the primary key for the Contact object.

![Match a DMO on unified object lookup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_enrichment_matching_logic_green_dmo.png)