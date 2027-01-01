---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c725bb8c98647d0a11a5ecf85dcbf5d3d3bd5fd8f1379e1090655ab220c4054c
title: CRM Analytics Metadata Bridge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_bi_metadata_bridge.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_metadata_bridge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0d5b423371135781595ee45e55dc36f77a64859f1b8b753252db7f12f7cbd95
description: Use the CRM Analytics Metadata Bridge to extend any existing semantic model in your data space from your CRM Analytic dashboards. Bring your recipe buckets, legacy dataflows, and dataset field labels into your generated semantic models. Save time by adding missing source object fields to existing data lake objects (DLO) during generation. Review calculated fields in generated semantic models history.
products:
  - Cross Cloud
release: "264"
---
# CRM Analytics Metadata Bridge

Use the CRM Analytics Metadata Bridge to extend any existing semantic model in your data space from your CRM Analytic dashboards. Bring your recipe buckets, legacy dataflows, and dataset field labels into your generated semantic models. Save time by adding missing source object fields to existing data lake objects (DLO) during generation. Review calculated fields in generated semantic models history.

- **[Extend Any Semantic Model with Fields from Your CRM Analytics Dashboards](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_metadata_bridge_extend_all_models.htm&release=264.0.0&type=5)**  
    Use the CRM Analytics Metadata Bridge to extend any existing semantic model in the data space with objects, fields, and calculated fields from your CRM Analytics dashboards.The extended semantic model is a copy of your base semantic model, merging your CRM Analytics source data with your Tableau Next data objects. Previously, you could extend only the Customer 360 semantic model.
- **[Import Buckets, Dataflows, and Field Labels into Your Semantic Model](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_metadata_bridge_improvements.htm&release=264.0.0&type=5)**  
    Bring your recipe buckets, legacy dataflows, and dataset field labels into the semantic models that the CRM Analytics Metadata Bridge generates. Bucket transformations become calculated fields, dataflows work as sources alongside recipes, and dataset XMD labels become display names. For example, fields show up as "Annual Revenue," not "AnnualRevenue." Move more of your CRM Analytics data into semantic models and keep more of your customizations.
- **[Discover and Resolve Field Discrepancies During Semantic Model Generation](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_metadata_bridge_add_missing_fields.htm&release=264.0.0&type=5)**  
    When reviewing mapped fields, now you can easily add missing source fields to existing data lake objects (DLO) during semantic model generation. When your CRM Analytics assets use fields that exist in the source object but not in the existing DLO, the Metadata Bridge shows the missing fields and allows you to add them in place. This process eliminates the need to add your source fields manually.
- **[Reference Base Model Fields in Extended Models and Review Calculated Field Results](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_metadata_bridge_calculated_fields.htm&release=264.0.0&type=5)**  
    Calculated fields generated in an extended model can now reference fields from the base model's objects. If a referenced field isn't mapped in either model, the CRM Analytics Metadata Bridge leaves out the calculated field and reports it as failed. In the bridge history, you can review and download calculated field results after you leave the generation step. Previously, the results appeared one time, in the generation step, and were not stored for later reference.