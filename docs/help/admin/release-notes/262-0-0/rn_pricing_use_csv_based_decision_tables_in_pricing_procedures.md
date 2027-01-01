---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cfe2039e8e8bb996a4f68a7ebcf9d852ff4ec4c6106c7fe9c7c81406c848e78
title: Use CSV-Based Decision Tables in Pricing Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pricing_use_csv_based_decision_tables_in_pricing_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pricing_use_csv_based_decision_tables_in_pricing_procedures.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9b3ddce3e26ab1ecd3134676ef7e78f606bcc7070aea14f6d142976cf2f06d5
description: Integrate large datasets into your pricing logic by looking up data in CSV-based decision tables. This alternative to standard or custom object sources supports all elements under pricing usage types. Manage up to 100,000 rows for non-versioned and single-versioned tables by importing your CSV definitions.
products:
  - Cross Cloud
release: "262"
---
# Use CSV-Based Decision Tables in Pricing Procedures

Integrate large datasets into your pricing logic by looking up data in CSV-based decision tables. This alternative to standard or custom object sources supports all elements under pricing usage types. Manage up to 100,000 rows for non-versioned and single-versioned tables by importing your CSV definitions. 

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**How:** To use CSV-based decision tables in your pricing procedures, from Setup, in the Quick Find box, enter Decision Tables, and then select **Decision Tables**. Create an advanced decision table with CSV as the source object, and then associate the table with a pricing recipe.