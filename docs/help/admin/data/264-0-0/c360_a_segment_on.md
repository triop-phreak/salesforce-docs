---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5d82e8f799635a6ce93224d4c4efd305d7555088e3a25456b0cc53da8b5a5e0
title: Segment On
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_segment_on.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_segment_on.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd4d7cb24c8de5c5456f4710772517936a91b7191eacb55a94b84a62aa19c83e
description: Segment On defines the target object used to build your segment. You can choose an object marked as Profile or Engagement type during ingestion. For example, you can build a segment on Unified Individual, Unified Household, Account, Reservations, Sales Order, etc.
products:
  - Data 360
release: "264"
---
# Segment On

Segment On defines the target object used to build your segment. You can choose an object marked as Profile or Engagement type during ingestion. For example, you can build a segment on Unified Individual, Unified Household, Account, Reservations, Sales Order, etc.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

The target object chosen determines which attributes are available in the attribute library that you can use as segment filters.

## Find a Segment On Object

When you create a segment, use the Segment On picker to choose your target object. The picker supports search and sorting, so you can locate the object you need faster. You can still choose any object marked as Profile or Engagement type during ingestion.

## Unified Individual or Individual

To take advantage of Identity Resolution, use the Unified Individual as your segment target. With Identity Resolution, you can segment on profile, behavioral, and transactional data from disparate data sources as one Unified Individual.

If you have data from multiple data sources in Data 360, Identity Resolution and segmenting on the Unified Individual is recommended. If you aren’t using Identity Resolution, use Individual as your segment target.

You can consolidate Unified Individuals into groups of individuals called households. Segment on Unified Household to identify households with specific criteria.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Segmenting on the Individual instead of the Unified Individual can result in duplicate or skipped entities in your count.

#### See Also

- [_Salesforce Help_: Group Individuals into Households](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_unify_households.htm&language=en_US)
- [_Salesforce Help_: Match Rules for Households](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_match_rules_households.htm&language=en_US)
- [_Salesforce Help_: Category](https://help.salesforce.com/s/articleView?id=data.c360_a_category.htm&release=264.0.0&type=5 "When creating a data stream, select a category or type of data found in that data stream.")
- [_Salesforce Help_: Unify Source Profiles](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_unify_source_profiles.htm&release=264.0.0&type=5 "Use identity resolution in Data 360 to consolidate data from different sources into comprehensive views of your customers and accounts. Identity resolution uses matching and reconciliation rules to link data about people or accounts into unified profiles. Identity resolution creates complete, actionable views of your customers but doesn’t create golden records and isn’t a master data management (MDM) system. Each unified profile contains all the unique contact point values from all sources. You choose which view of your customers to use based on each business use case you want to solve.")