---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb755f6c952d8bab66ed0ebcb4ca5e597a4a300cd524edbc3b7312b92b6f3a7c
title: Dynamic Data Masking Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_dynamic_masking_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_dynamic_masking_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15a42f51292f09312f3b8273f01ae4030252eba43201a7cd709c42a2cfabd06c
description: Use these best practices to protect sensitive information with dynamic data masking in Data 360 while preserving data usability and query performance.
products:
  - Data 360
release: "264"
---
# Dynamic Data Masking Best Practices

Use these best practices to protect sensitive information with dynamic data masking in Data 360 while preserving data usability and query performance.

- Sensitive data classification: Before creating masking policies, audit your data model to identify fields that contain sensitive or regulated details. Focus protection on personally identifiable information (PII), financial records, health data, and proprietary business metrics.
- Permission-based masking controls: Base masking criteria on custom permissions assigned to user profiles. Granting unmasked visibility to authorized roles while redacting or nullifying fields for general users ensures that data exposure aligns directly with job responsibilities.
- Balance usability and security: Configure masking to protect sensitive values without preventing users from completing daily workflows. Over-masking non-critical attributes creates operational friction and degrades the utility of analytics dashboards and reports.
- Avoid masking fields used in joins: Avoid masking key fields that establish data relationships or serve as primary query filters. Masking join keys breaks relationship links and prevents query engines from matching records correctly. For example, a row-level security (RLS) policy that evaluates joins on masked key values returns no results, and related lists built on masked key fields fail to display data.
- Choose a masking method based on the value length: **First N** and **Last N** masking hide a fixed number of characters. For example, masking the first 2 characters of Linda Clarke returns \*\*nda Clarke, which shows the rest of the name. If a value has fewer than N characters, masking all but the last N characters shows the entire value. Use full redaction when value length varies.