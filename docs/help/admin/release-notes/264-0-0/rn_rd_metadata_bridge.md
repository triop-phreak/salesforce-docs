---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63bd78f6d7c2a58b74968e899fb856ce65344844965da8645c923d100f0300e9
title: Reports Metadata Bridge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_rd_metadata_bridge.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_rd_metadata_bridge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72ffb47d23eaf670819c3d6cdc9986f91ec835ccad44ffaeb97316d849fc3e9e
description: Use the Reports Metadata Bridge to extend any existing semantic model in your data space from your Lightning reports. Bring your objects, fields, and calculated fields into your generated semantic models. Save time by adding missing source object fields to existing data lake objects (DLOs) during generation. Review calculated fields in generated semantic models history.
products:
  - Cross Cloud
release: "264"
---
# Reports Metadata Bridge

Use the Reports Metadata Bridge to extend any existing semantic model in your data space from your Lightning reports. Bring your objects, fields, and calculated fields into your generated semantic models. Save time by adding missing source object fields to existing data lake objects (DLOs) during generation. Review calculated fields in generated semantic models history.

- **[Extend Any Semantic Model with Fields from Your Reports](https://help.salesforce.com/s/articleView?id=release-notes.rn_rd_metadata_bridge_extend_any_sdm.htm&release=264.0.0&type=5)**  
    Use the Reports Metadata Bridge to extend any existing semantic model in the data space with objects, fields, and calculated fields from your Lightning Experience reports. Reuse report metadata to support your reporting needs without recreating fields or modifying the base semantic model. Previously, you could extend only the Customer 360 semantic model.
- **[Include More Report Data in Your Semantic Model](https://help.salesforce.com/s/articleView?id=release-notes.rn_rd_metadata_bridge_add_more_reports.htm&release=264.0.0&type=5)**  
    Make sure that your semantic model reflects all your critical business data by adding reports beyond the ones that the Reports Metadata Bridge suggests. Search for and select the reports that you want, and the bridge traces each one through its report type and adds the underlying objects to your semantic model. Previously, you could include only the reports that the bridge suggested.
- **[Discover and Resolve Field Discrepancies During Semantic Model Generation](https://help.salesforce.com/s/articleView?id=release-notes.rn_rd_metadata_bridge_review_field_mapping.htm&release=264.0.0&type=5)**  
    When reviewing mapped fields, now you can easily add missing source fields to existing data lake objects (DLO) during semantic model generation. When your report types use fields that exist in the source object but not in the existing DLO, the Reports Metadata Bridge shows the missing fields and allows you to add them in place. This process eliminates the need to add your source fields manually
- **[Reference Base Model Fields in Extended Models and Review Calculated Field Results](https://help.salesforce.com/s/articleView?id=release-notes.rn_rd_metadata_bridge_calculated_fields_reference_extend.htm&release=264.0.0&type=5)**  
    Calculated fields generated in an extended model can now reference fields from the base model's objects. If a referenced field isn't mapped in either model, the Reports Metadata bridge leaves out the calculated field and reports it as failed. In the bridge history, you can review and download calculated field results after you leave the generation step. Previously, the results one time, in the generation step, and were not stored for later reference.