---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76a7fafd458497857ddb006c531be05fafaeab2c69cc4e09c63845026c27b028
title: Check for Duplicate Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_data_create_check_for_duplicate_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_data_create_check_for_duplicate_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6bf3714d1622c987d55316bc63e2c3b685f035b933641ed37b7678d76be2669
description: To prevent duplicate records, check for records that match a set of criteria and specify what happens if the flow finds matching records. Some field-level configurations and validations in your org override the settings in the Create Records element.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Check for Duplicate Records

To prevent duplicate records, check for records that match a set of criteria and specify what happens if the flow finds matching records. Some field-level configurations and validations in your org override the settings in the Create Records element.

To check for duplicate records, enable **Check for Matching Records**. You can then specify the conditions to look for when checking for duplicate records.

## If a Single Matching Record Exists

Decide what action to take if a single matching record is found.

 
| Select | If you want to |
| --- | --- |
| **Update the matching record** | Update the matching record with the values that you specified in the Create Records element. |
| **Skip the matching record** | Skip the matching record and don't create or update any records. |

## If Multiple Matching Records Exist

Decide what action to take if multiple matching records are found.

 
| Select | If you want to |
| --- | --- |
| **Update the most recently modified record** | Update the most recently modified matching record with the values that you specified in the Create Records element. |
| **Skip all matching records** | Skip all of the matching records and don't create or update any records. |