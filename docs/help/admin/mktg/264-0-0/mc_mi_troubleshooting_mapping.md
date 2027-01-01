---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1262040473ab19d3b73571bfc62dc7db15b9290c67abdfb4c7f11aefcfcda8d6
title: Troubleshooting Mapping Errors in Marketing Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_troubleshooting_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_troubleshooting_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acf31a1d18448093c95eec100a9f052702ad46b0193e961adc1084b9f283bd55
description: TotalConnect automatically validates your data mapping to meet system requirements during ingestion. These validations detect errors like missing templates, mismatched data types, or unmapped primary keys and provide guidance for resolution. Improving data accuracy enhances analysis and reporting quality.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Troubleshooting Mapping Errors in Marketing Intelligence

TotalConnect automatically validates your data mapping to meet system requirements during ingestion. These validations detect errors like missing templates, mismatched data types, or unmapped primary keys and provide guidance for resolution. Improving data accuracy enhances analysis and reporting quality.

Mapping Validation Errors and Resolutions   
| Validation | Description | Resolution |
| --- | --- | --- |
| Template Not Found | The system couldn't locate the selected Data Model Template for mapping fields. This error typically occurs if the template doesn’t exist or was deleted | Select an existing template or create a new one to continue. |
| Missing Date Field | A date field isn’t mapped. Date fields are essential for time-based analysis and reporting. | Map a date-type field in your data to the Date field to continue. |
| Invalid Field Mapping | Some of the fields in your data don’t correspond to valid schema fields in the selected template. | Review and adjust the field mappings to make sure all the fields match the template's schema. |
| Data Type Mismatch | The data type of a mapped field doesn’t match the expected type in the schema. For example, a text field might be mapped to a numeric field. | Update the mappings or adjust the data type in the preview so that each field aligns with the correct data type. |
| Primary Key Not Mapped | If you map an attribute, such as Campaign Details, you must also include its associated primary key, campaignId, to ensure data integrity. | Make sure the primary key for any mapped attributes is included in the mapping. |
| Field Length Exceeds Limit | A field exceeds the maximum allowed length in the schema. | Shorten the field or adjust the mapping to comply with the limit. |
| Missing Media Buy ID | MediaBuyId must be mapped when fields like campaignId, channelId, productId, or deviceId are included for proper linking. | Map the mediaBuyId field to continue. |