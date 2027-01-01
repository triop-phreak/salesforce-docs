---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af5ffc40ab203b8916997f5586d3de27f441051d796fc4d71b96bacd06ff5ede
title: Analyze Your Data More Precisely with Expanded CRM Analytics Measure Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_bi_integrate_measure_improvements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_integrate_measure_improvements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7625b7454026db9fb95de2e852e7e849e4e9dda111d9f6cc1cad03fe19fa22f4
description: CRM Analytics adds 18-digit precision support for measures, preventing value overflow errors and keeping your calculated values accurate at scale. If your org has null measure handling in datasets enabled, you also see faster query performance.
products:
  - Cross Cloud
release: "264"
---
# Analyze Your Data More Precisely with Expanded CRM Analytics Measure Support

CRM Analytics adds 18-digit precision support for measures, preventing value overflow errors and keeping your calculated values accurate at scale. If your org has null measure handling in datasets enabled, you also see faster query performance.

**Where:** This change applies to CRM Analytics in Lightning Experience in Developer, Enterprise, Performance, and Unlimited editions.

**How:** To get these enhancements, run your recipes with a full data sync to refresh measure values in your datasets.

If your org was created before Spring '17, you might not have null measure handling in datasets enabled by default. To enable it, go to Setup, search for Analytics, and select **Settings**. Enable **Allow null measure handling for datasets**.

#### See Also

- [_Salesforce Help_: Handle Null Numeric Values](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_null_measures.htm&language=en_US)