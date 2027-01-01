---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bef1b43245e990fd9d5e637fda5bab568160e995595149737bdb6aae4ce41db6
title: Transform Forecast Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_transform_fact_to_opportunity_concept.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_transform_fact_to_opportunity_concept.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a74c07e4f41addc2415a79228b5249217c5f8eb8c0801877a836d463b2b539ea
description: After you generate the manufacturing program component forecasts, your account managers can use the forecast data to create opportunities. Use the Transformations API with Program Based Business to convert the manufacturing program component forecast fact records to opportunities. You can also use the Transformations API to convert quotes to sales agreements.
products:
  - Manufacturing
release: "264"
---
# Transform Forecast Data

After you generate the manufacturing program component forecasts, your account managers can use the forecast data to create opportunities. Use the Transformations API with Program Based Business to convert the manufacturing program component forecast fact records to opportunities. You can also use the Transformations API to convert quotes to sales agreements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To ensure that the transformation works correctly, define mappings between the fact and opportunity objects or the quote and sales agreement objects using the ObjectHierarchyRelationship metadata API.

For more information on the Transformations API, see [Transformations](https://developer.salesforce.com/docs/atlas.en-us.mfg_api_devguide.meta/mfg_api_devguide/connect_resources_transformations.htm).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note The Transformations API can be used to convert both active and inactive fact records to opportunities. We recommend that you specify only active fact record IDs when using the API.

1. **[Create Object Hierarchy Relationship Mappings for Program Based Business Transformations](https://help.salesforce.com/s/articleView?id=ind.pbb_create_transformations_task.htm&release=264.0.0&type=5)**  
    Create a mapping definition record in the ObjectHierarchyRelationship object for the source to target mapping at each level in the hierarchy.