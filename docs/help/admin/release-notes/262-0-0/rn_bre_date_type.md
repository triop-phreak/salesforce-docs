---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61b1bd4381dffd588fd09c93c836fa129de2270867546ce806c969f76b5bfd6c
title: Use Date Data Type in Advanced CSV-Based Decision Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_bre_date_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bre_date_type.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56a654475b8ae0e8906d86af6809093b06d77118d32b39b0228ad9ad5d4720db
description: Advanced CSV-based decision tables now support the Date data type, so you can define input and output columns that match date values directly, without time components. Previously, CSV-based decision tables supported DateTime but not Date as a standalone data type. Teams that needed to evaluate or return date-only values had to use DateTime as a workaround. Now you can define Date columns directly, keeping your decision table data clean and aligned with date-only fields in your org.
products:
  - Cross Cloud
release: "262"
---
# Use Date Data Type in Advanced CSV-Based Decision Tables

Advanced CSV-based decision tables now support the Date data type, so you can define input and output columns that match date values directly, without time components. Previously, CSV-based decision tables supported DateTime but not Date as a standalone data type. Teams that needed to evaluate or return date-only values had to use DateTime as a workaround. Now you can define Date columns directly, keeping your decision table data clean and aligned with date-only fields in your org.

**Where:** This change applies to Lightning Experience in Enterprise, Professional, Unlimited, and Developer editions where Business Rules Engine is enabled.

**How:** When creating an advanced CSV-based decision table, select **Date** as the data type for an input column. Upload your CSV file with date values in the supported format. When the decision table runs, it evaluates date inputs and returns date outputs as expected.

#### See Also

- [_Salesforce Help_: Supported Data Types and Operators in Decision Tables](https://help.salesforce.com/s/articleView?id=ind.supported_data_types_and_operators_in_decision_tables.htm&language=en_US)