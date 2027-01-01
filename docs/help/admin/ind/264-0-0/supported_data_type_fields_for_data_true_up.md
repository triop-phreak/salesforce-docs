---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90be4ea727865d5da29570ade98b251b9228a4956d68a9b901d6bb95a540eaa1
title: Supported Data Type Fields for Data True-Up
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/supported_data_type_fields_for_data_true_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.supported_data_type_fields_for_data_true_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 205aa17fa33cde308f7aa557e207a2093450d7b6c55602e157daee395d3e4deb
description: Review the supported data types for use with Data True-Up tokens. It includes compatibility, descriptions, and any known issues or considerations.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Supported Data Type Fields for Data True-Up

Review the supported data types for use with Data True-Up tokens. It includes compatibility, descriptions, and any known issues or considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Data Types

  
| Data Type | Description | Supported |
| --- | --- | --- |
| Auto Number | Generates a unique, system-defined sequence number for each new record in a format that you specify. The number is automatically incremented for each new record. | Yes |
| Lookup Relationship | Creates a reference to another object. Allows you to select a value from a popup list linked to that object. The other object is the source of the values in the list. | Yes |
| Checkbox | Allows you to select a True (checked) or False (unchecked) value. | Yes |
| Currency | Accepts currency values and auto-formats them. Useful for exporting data. | Yes |
| Date | Accepts date input or calendar selection. | Yes |
| Email | Accepts email addresses and validates its format. Supports email related actions such as Send Email. | Yes |
| Number | Accepts numeric input. Removes leading zeros. | Yes |
| Percent | Accepts numeric input and auto-formats the input with a percent symbol. | Yes |
| Phone | Accepts and formats phone numbers. | Yes |
| Picklist | Allows you to select one value from a predefined list. | Yes |
| Picklist (Multi-Select) | Allows you to select multiple values from a list. Shows values separated by semicolons, for example, `New Delhi;Mumbai`. | Yes |
| Text Area (Long) | Accepts up to 131,072 characters. | Yes |
| URL | Accepts valid website addresses. Opens the URL in a new browser window. | Yes |
| Record Type | Determines the page layouts, picklist values, and business processes available for a record. Allows you to create different sets of values and processes for the same object, tailored to specific business needs. | Yes |