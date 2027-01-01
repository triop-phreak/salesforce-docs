---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecb569df51308376a054b00c9a47054c2309de04c5d0b9c91888418d7e71b9c1
title: Discovery Framework Data Capture Flow Question Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_df_data_capture_question_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_df_data_capture_question_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4fb03951ec0e1565a87efefc800bd663f695030418bd40fa972eb5968aef3ad
description: Discovery Framework-Based Data Capture forms supports only specific data types in the questions that you create. The data type that you select when you create an assessment question maps to a standard flow screen component.
products:
  - Field Service
release: "264"
---
# Discovery Framework Data Capture Flow Question Types

Discovery Framework-Based Data Capture forms supports only specific data types in the questions that you create. The data type that you select when you create an assessment question maps to a standard flow screen component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Field Service, Discovery Framework, and Discovery Framework Data Capture Flow are enabled</td></tr></tbody></table>

This table lists the supported question data types and shows how each data type maps to a flow screen component.

  
| **Question Data Type** | **Flow Screen Component** | **Description** |
| --- | --- | --- |
| Checkbox | Checkbox | Select a checkbox to indicate whether a record has a certain attribute. |
| Date | Date | Select a date. |
| DateTime | Date & Time | Select a date and time. |
| Decimal | Number | Enter a number that contains a decimal point. |
| File | File Upload | Upload and attach files to records. |
| Integer | Number | Enter a number. |
| Multi-select | Multi-Select Picklist | Select more than one picklist value from a list that you define. |
| Radio | Radio Buttons | Select one from a limited number of options. |
| Select | Picklist | Select a single picklist value from a list that you define. |
| Text | Text | One-line text input field. Enter any combination of letters, numbers, or symbols, up to 255 characters. |
| Text Area | Long Text Area | Multi-line text input field. Enter any combination of letters, numbers, or symbols, up to 255 characters that appear on separate lines. |