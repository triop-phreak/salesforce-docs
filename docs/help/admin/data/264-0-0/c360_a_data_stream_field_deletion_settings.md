---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52ccff0400ac4bb631ef96de6ddef4322b6224eca7d8800ebe47e929759f0085
title: Considerations for Data Stream Field Disablement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_stream_field_deletion_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_field_deletion_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60aee2d66e6407dc27565802c5b8f15408e6fe389890e452a135d44706bbde01
description: There are few restrictions to consider when planning to disable a data stream field.
products:
  - Data 360
release: "264"
---
# Considerations for Data Stream Field Disablement

There are few restrictions to consider when planning to disable a data stream field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Edition</td></tr></tbody></table>

## Common Considerations

You can't disable these types of data stream fields.

- Fields used as part of the Primary Key, Event Date Time, Organization Unit Identifier or Record Modified fields.
- System-generated fields such as Data Source, Data Source Object, cdp\_sys\_SourceVersion, and Internal Organization.
- Fields used as source fields in any other formula field.
- Fields of a data stream that is deployed from a Package.
- Fields of data stream ingesting data from Marketing Cloud Engagement Bundle and Mobile SDK streams.

## Considerations for Disabling a Field in CRM

- To delete a field from your connected CRM, first disable that field from Data 360 to avoid ingestion errors in data streams.
- After you disable a field, you can delete the field through the connected Salesforce CRM Object Manager admin tool. Then remove the field from the Data 360 permission set in that connected Salesforce CRM.