---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fbbad4e779b20a09c446120ac55432cd84924f9b04d68cf4eb238741a856925
title: Map Data in Marketing Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_mapping_in_mi.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_mapping_in_mi.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92f54827299b3d5013f1f27564851516806ad46996c53a33cd5f63c726c3f379
description: Map source data to the Marketing Intelligence data model to prepare it for analysis and reporting. Review automatically suggested mappings, transform source values with mapping formulas, and resolve validation errors before deploying your data pipeline.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Map Data in Marketing Intelligence

Map source data to the Marketing Intelligence data model to prepare it for analysis and reporting. Review automatically suggested mappings, transform source values with mapping formulas, and resolve validation errors before deploying your data pipeline.

When a pipeline includes multiple ad accounts, every account uses that pipeline’s mapping. You can’t map fields differently for one account in the pipeline.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_note.png)

Note

For Google Ads and Meta Ads data pipelines, mappings apply to all ad accounts in the pipeline, not to individual accounts.

- **[Field Mapping in Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_automapping.htm&release=264.0.0&type=5)**  
    Automapping streamlines data integration by automatically mapping source file or Data Lake Object (DLO) fields to the Marketing Intelligence data model. TotalConnect automatically creates the data transforms necessary to align input with the Marketing Intelligence semantic data model.
- **[Troubleshooting Mapping Errors in Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_troubleshooting_mapping.htm&release=264.0.0&type=5)**  
    TotalConnect automatically validates your data mapping to meet system requirements during ingestion. These validations detect errors like missing templates, mismatched data types, or unmapped primary keys and provide guidance for resolution. Improving data accuracy enhances analysis and reporting quality.
- **[Mapping Formulas in Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_mapping_formulas.htm&release=264.0.0&type=5)**  
    Mapping formulas transform source data during ingestion, before it’s stored in Marketing Intelligence. Use them to clean, standardize, and enrich incomplete, inconsistent, or incorrectly formatted data without editing the source files. Unlike calculated fields in the semantic layer, which apply logic at runtime, mapping formulas permanently change the stored values.