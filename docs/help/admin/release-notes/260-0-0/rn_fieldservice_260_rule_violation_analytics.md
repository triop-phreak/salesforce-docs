---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3c791cd5d1028f95e5409a0b203752f2ce905929b8ae389064610e754b8ba47
title: Get More Transparency into Service Operation Inefficiencies with Rule Violation Analytics (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_fieldservice_260_rule_violation_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_260_rule_violation_analytics.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08da50e83699c3413512d0fcfaf1de9e29249e122034ea7cb1642458a74fa9a9
description: Understand the root causes of rule violations in manual scheduling, such as geographical imbalances or skill gaps, and make data-driven decisions by analyzing trends and patterns. Rule Violation Analytics, built on the Enhanced Scheduling and Optimization Data Model, captures all rules that are manually violated on the Gantt. Easily query this data via a semantic data model and draw insights by creating a comprehensive dashboard in Tableau Next. Visualize ‌rule violations, track metrics like the frequency of specific rule violations, and identify dispatchers or territories with recurring issues. Proactively address inefficiencies for better resource allocation, workforce planning, and dispatcher training.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Get More Transparency into Service Operation Inefficiencies with Rule Violation Analytics (Beta)

Understand the root causes of rule violations in manual scheduling, such as geographical imbalances or skill gaps, and make data-driven decisions by analyzing trends and patterns. Rule Violation Analytics, built on the Enhanced Scheduling and Optimization Data Model, captures all rules that are manually violated on the Gantt. Easily query this data via a semantic data model and draw insights by creating a comprehensive dashboard in Tableau Next. Visualize ‌rule violations, track metrics like the frequency of specific rule violations, and identify dispatchers or territories with recurring issues. Proactively address inefficiencies for better resource allocation, workforce planning, and dispatcher training.

**Where:** This feature is available in Lightning Experience in Enterprise, Unlimited, and Developer editions with the Field Service managed package installed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Rule violation Analytics is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

**How:** In Setup, go to Field Service Settings and verify that Field Service Enhanced Scheduling and Optimization is enabled. Then, go to Salesforce Go and search for **Data Cloud Home Org for Field Service**. In the Complete the Basic Steps section, turn on **Ingest Data from Enhanced Scheduling & Optimization**.

#### See Also

- [_Salesforce Help_: Get Rule Violation Analytics](https://help.salesforce.com/s/articleView?id=service.pfs_rule_violation_analytics_parent.htm&language=en_US)