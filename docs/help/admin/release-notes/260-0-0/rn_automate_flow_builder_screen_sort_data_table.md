---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b1162070624ff832ba4e6d03120fdf0565c3f6d902b6af7b393fbe3532c8b84
title: Organize Data Table Records with Column Sorting at Runtime
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_builder_screen_sort_data_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_screen_sort_data_table.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df8861711f40b6a5007720e1739ce1eebc8bd13d415ca1bab5f1ecf5c91b6035
description: Enable users to organize their view of records directly in the flow screen. By clicking column headers, users can sort records alphabetically or numerically at runtime. Previously, the Data Table component displayed records in a fixed order, requiring users to scan manually to find what they needed.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Organize Data Table Records with Column Sorting at Runtime

Enable users to organize their view of records directly in the flow screen. By clicking column headers, users can sort records alphabetically or numerically at runtime. Previously, the Data Table component displayed records in a fixed order, requiring users to scan manually to find what they needed.

**Where:** This change applies to Lightning Experience in Essentials, Pro Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**How:** In a screen flow, configure the Data Table component columns to allow sorting.

![Account Type field configuration in Configure Columns of the Data Table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/automate/rn_automate_flow_builder_screen_data_table_sorting.png)

At flow runtime, users can sort data by clicking the supported column header. Sorting does not affect the order of selected or edited row collection values.

#### See Also

- [_Salesforce Help_: Flow Screen Input Component: Data Table](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_data_table.htm&type=5&language=en_US)