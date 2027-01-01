---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95b53032e605357a76a04e851fc5cc9cbf5ebd092590029e901eb2d562bbe1ac
title: Object Record Filters in Anonymization Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/anonymize_o_templates_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.anonymize_o_templates_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f071fef64b28cea6d4f9426990fa3224ddd050085665003a5df1da2d90e5660d
description: For each object listed in the Anonymized objects panel of an anonymize template, you can define filters that are applied to the object's fields during an anonymize job to filter the object’s records. Filtering object records enables you to refine the anonymization to be more precise by instructing anonymize processing to select for anonymization only the most relevant or essential records of a given object. Object record filters are only applied during standalone anonymize jobs.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Object Record Filters in Anonymization Templates

For each object listed in the Anonymized objects panel of an anonymize template, you can define filters that are applied to the object's fields during an anonymize job to filter the object’s records. Filtering object records enables you to refine the anonymization to be more precise by instructing anonymize processing to select for anonymization only the most relevant or essential records of a given object. Object record filters are only applied during standalone anonymize jobs.

## Restrictions on Object Record Filters

An anonymization template's object record filters are ignored:

- When using the template to anonymize as part of a seeding job
- When using the template to generate synthetic data as part of a seeding job

This restriction applies regardless of whether the seeding job is initiated manually or by schedule.

## Anonymization Report

For an anonymize job that applied object record filters, the generated Anonymization Report always mentions the application of these filters.

## UI Indicators

In an anonymization template that is currently displayed in the UI, the Anonymized objects panel lists each object currently included in the template. Each listed object displays either the Filtered icon (record filters currently defined for the object) or the Not filtered icon (no record filters currently defined for the object).

## Types of Filters

You can define any of these types of filters:

- Simple filter (a single, conditional statement)
- Compound filter (multiple simple filters connected by (logically evaluated using) the + (AND) operator)
- Multiple complex filter, which can be composed of:
    - Multiple simple filters connected by (logically evaluated using) the OR operator
    - Multiple compound filters connected by (logically evaluated using) the OR operator
    - Any mixture of simple filters and compound filters connected by (logically evaluated using) the OR operator

## Simple Filter

Each simple filter (a single, conditional statement) is typically composed of:

- 1st field - a selected object field, for example, Account Priority, or Field Name
- 2nd field - a selected operator, for example, not equal to or one of
- 3rd field - provide either a single value or multiple values that are evaluated against the actual, existing value in the object field of a record, using the selected operator. When the selected operator in the 2nd field is either one of or none of and you paste multiple values into the 3rd field, these values must be comma-separated.

There are object fields that, when selected, require a 4th field for their conditional statement. For example, the field System Modstamp in the object FieldPermissions, if selected, its conditional statement includes a 4th field, which defines a time frame (see the image provided in the following section).

## Filter Evaluation Order

Anonymization processing logically evaluates filters in order of their appearance in the Filters dialog (from \[top AND across\] then successively OR’d to \[bottom AND across\]).

- **[Define or Delete Object Record Filters](https://help.salesforce.com/s/articleView?id=platform.anonymize_o_templates_define_filter.htm&release=264.0.0&type=5)**  
    Create or delete object records filters with an anonymization template in Edit mode.
- **[View Object Record Filters](https://help.salesforce.com/s/articleView?id=platform.anonymize_o_templates_view_filters.htm&release=264.0.0&type=5)**  
    View object records filters in an anonymization template in view-only mode.