---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93d0a361eb53493deeef947a21c4a2c28718afe34175c82e01e41c121dab29b6
title: Review Objects in the Base Semantic Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_analytics_metadata_bridge_extend_review_existing.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_extend_review_existing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15e90d0437672854e730d6c5dd28a353853d42a8fabfafdf4a55720adb65824f
description: During field mapping, the CRM Analytics Metadata Bridge shows source objects that are already in the base semantic model so you can focus on the objects and fields that the extend flow adds.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Review Objects in the Base Semantic Model

During field mapping, the CRM Analytics Metadata Bridge shows source objects that are already in the base semantic model so you can focus on the objects and fields that the extend flow adds.

When you extend an existing semantic model, if an object is already in the base semantic model but the CRM Analytics dashboards, dataflows, and recipes use fields that the base semantic model doesn't expose, the extended semantic model includes those extra fields. At each field mapping step, the bridge separates source objects into two groups so that you know what's new and what already exists.

## Field Mapping and Data Lake Object Generation

On the DLO mapping step, the bridge shows:

- **Mapped** - source objects that need a DLO created or an existing DLO mapping confirmed for the extended semantic model.
- **Already in the Semantic Layer** - source objects that the base semantic model already includes. These entries are read-only, and the bridge doesn't create new DLOs for them.

![Selecting source objects to map to the data lake objects](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_metadata_bridge_extend_field_mapping_dlo.png)

Complete DLO setup for the source objects listed in **Mapped** and on the **Require Action** tab, and then continue to DMO mapping. See [Map Fields and Generate Data Lake Objects](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_map_fields_dlo.htm&language=en_US) for the shared steps.

## Field Mapping and Data Model Object Generation

On the DMO mapping step, the bridge shows the same two groups:

- **Mapped** - source objects that need a DMO mapping for the extended semantic model.
- **Already in the Semantic Layer** - source objects mapped to DMOs in the base semantic model. The bridge indicates whether each existing DMO is **Standard** or **Custom**. These entries are read-only.

![Selecting source objects to map to the data model objects](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_metadata_bridge_extend_field_mapping_dmo.png)

Confirm the target DMOs for the source objects listed in **Mapped**, complete DMO setup for any objects on the **Require Action** tab, and continue to the semantic model generation step. See [Map Fields and Generate Data Model Objects](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_map_fields_dmo.htm&language=en_US) for the shared steps.

Then, continue to [Generate the Extended Semantic Model (Beta)](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_extend_generate.htm&language=en_US)