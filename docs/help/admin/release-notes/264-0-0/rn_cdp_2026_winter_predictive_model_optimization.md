---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 556c62b7839d8dfee33a5cc66b8dde81aeda3e2d747f68834a650d36c9418a7d
title: Optimize Decisions with Business Constraints (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_winter_predictive_model_optimization.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_predictive_model_optimization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21e6a7761083c8f7f14f3f9cab46d67f2038ec115f762974970b8ac5bb5b729b
description: In Data 360, create optimizations that combine predictive insights with business constraints, such as pricing limits, promotion budgets, and inventory caps. Regression and classification models predict outcomes, and optimizations determine the best solution within your operational boundaries.
products:
  - Cross Cloud
release: "264"
---
# Optimize Decisions with Business Constraints (Beta)

In Data 360, create optimizations that combine predictive insights with business constraints, such as pricing limits, promotion budgets, and inventory caps. Regression and classification models predict outcomes, and optimizations determine the best solution within your operational boundaries.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Data 360.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Optimization is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**When:** This functionality is available starting in November 2026.

**Why:** With optimizations, you can:

- Set pricing, discounts, marketing budgets, and inventory allocation at optimal levels while adhering to business limits.
- Enforce record-level and aggregate business rules when the optimization runs.
- Store optimization results in data model objects (DMOs) to power them in flows, record pages, and Connect APIs.

**How:** From Data Cloud, go to the **AI Models** tab, and select **Optimization**. In the setup flow, select your training data, define your objective, optionally add a predictive model, and configure decision variables and constraints. Then save and run your optimization.