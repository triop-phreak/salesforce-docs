---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ca6cfe18c175b67df32d0f09545b3f3bf2c3988f59027e4a83ba7ec05a1be36
title: Use Date Operators in Decision Logic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_builder_use_date_operators_in_decision_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_use_date_operators_in_decision_logic.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afe8d4083df90b7492a4935f90754182dc7aa8dddc214b6fb937189d95dc97ca
description: Create date-based branching with date operators in Decision elements. Select operators such as Is Today, Is Anniversary of Today, and Last Number of Days when a condition uses a date data type. This update helps you model recency and milestone logic without formula workarounds.
products:
  - Cross Cloud
release: "262"
---
# Use Date Operators in Decision Logic

Create date-based branching with date operators in Decision elements. Select operators such as Is Today, Is Anniversary of Today, and Last Number of Days when a condition uses a date data type. This update helps you model recency and milestone logic without formula workarounds.

**Where:** This change applies to Lightning Experience and Salesforce Classic, for all flow types. It’s available in Essentials, Pro Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**Why:** Decision element conditions previously offered limited date comparison options. The expanded operators improve consistency with other comparisons in Flow Builder and support clearer logic for time-based outcomes.

**How:** In a Decision element, add or edit a condition that uses a date data type, and select a date operator. Configure the resource, operator, and comparison details to match your outcome paths.

#### See Also

- [_Salesforce Help_: Decision Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_decision.htm&type=5&language=en_US)