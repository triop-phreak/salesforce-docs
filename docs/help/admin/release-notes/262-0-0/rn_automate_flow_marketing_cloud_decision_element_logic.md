---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a08aab93044c1a7bffcddfac0ae8252c607cc7c20e7eebe0c7be258ea3737004
title: Build More Precise Logic in Decision Elements and Exit Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_marketing_cloud_decision_element_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_marketing_cloud_decision_element_logic.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ccb000619195b99c3d71df5a9cb7cfc388095df9af4dcaf6b15b808a547f064
description: Apply more powerful Decision element logic with nested condition groups. Combine conditions, add aggregation functions—Average, Sum, Max, Min—for numerical data types, and use expanded date operators such as Is Anniversary of Today, Is Today, and Last Number of Days. In exit rules, add aggregation functions for numerical data types.
products:
  - Cross Cloud
release: "262"
---
# Build More Precise Logic in Decision Elements and Exit Rules

Apply more powerful Decision element logic with nested condition groups. Combine conditions, add aggregation functions—Average, Sum, Max, Min—for numerical data types, and use expanded date operators such as Is Anniversary of Today, Is Today, and Last Number of Days. In exit rules, add aggregation functions for numerical data types.

**Where:** This change applies to Lightning Experience in Marketing Cloud Growth and Advanced editions.

**Why:** The Decision element previously limited conditions, date, and aggregation options. These updates help you express richer rules (for example, “average order total ≥ $100 and no order in the last 14 days”). Exit rules support aggregation functions for increased precision.

**How:** In a Decision element, select expanded date operators when the resource data type is Date, add condition groups for nested logic, and select aggregation functions for numerical data types. In exit rules, select aggregation functions for numerical data types.