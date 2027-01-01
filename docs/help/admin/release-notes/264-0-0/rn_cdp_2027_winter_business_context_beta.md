---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54999cea1819b9d259bec8bf560a462f56f4b5a97870225d2ba9d21f8d314a4c
title: Improve Agent Accuracy with Business Context in Salesforce Catalog (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_business_context_beta.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_business_context_beta.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 351cade3c189843cb3e4876e77f562b2cd305bd7f7a2a895461edd3c0804b750
description: Give your AI agents the knowledge of your business nuances that they need to answer questions accurately. Use Business Context to write specific descriptions or rules that are instructions to the AI for additional context. Salesforce and AI agents use this context of descriptions and business logic to find the right data and return more accurate answers to natural language questions. Generate context in minutes by importing a CSV or PDF file, or writing statements yourself. Then review, activate, and manage the context statements from one place in Salesforce Catalog.
products:
  - Cross Cloud
release: "264"
---
# Improve Agent Accuracy with Business Context in Salesforce Catalog (Beta)

Give your AI agents the knowledge of your business nuances that they need to answer questions accurately. Use Business Context to write specific descriptions or rules that are instructions to the AI for additional context. Salesforce and AI agents use this context of descriptions and business logic to find the right data and return more accurate answers to natural language questions. Generate context in minutes by importing a CSV or PDF file, or writing statements yourself. Then review, activate, and manage the context statements from one place in Salesforce Catalog.

**Where:** This change applies to Lightning Experience in Enterprise editions that have Data 360 enabled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Business Context is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**When:** This feature is available on a staggered basis starting in December 2026.

**Who:** To create and manage business context, users need the Data Cloud Architect permission set. Users without this permission set don't see the curation pages, but agents can still use the active context.

**Why:** Object names, field names, and descriptions don't always tell an agent what your data means to your business. For example, an agent doesn't know that your fiscal year starts in September, or that recognized revenue excludes contractual adjustments. Business Context fills that gap, so agents ask fewer clarifying questions and return answers that reflect how your business works.

**How:**

1. In Salesforce Catalog, go to Business Context, and click **New**.
2. Choose how to add context. You can upload a PDF or a CSV, or add statements manually. After you upload a file, or when you manually enter statements, you select which objects the context applies to.
    - Upload a PDF file. If you upload a PDF, Salesforce Catalog uses an LLM to extract the statements and fills in the name, type, statement, and the objects or fields that it applies to.
    - Upload a CSV file. If you upload a CSV, be sure that the file is formatted using the template provided in the flow. This method imports statements that are already scoped to objects and fields. This path doesn't use an LLM, so your statements are imported exactly as written.
    - Enter statements manually. You can also add your own statements while you review the extracted ones.
3. Review the statements. Click **Needs Attention** to review statement fields that need more review or are incomplete.
4. Select the statements that you want to activate, and then click **Save and Activate**. Agents can use active statements when they search the related objects and fields. Any statements that you don't activate or delete are saved as drafts.
5. To manage your statements later, use the All Business Context list view. Filter by object, field, creator, or status, and then edit, clone, activate, deactivate, or delete a statement. Agents don't use deactivated statements, but the statements stay in Salesforce Catalog so you can activate them later. Two identical statements can't both be active.

#### See Also

- [Ground Users and Agents in Your Metadata with Salesforce Catalog (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_salesforce_catalog_ga.htm&release=264&type=5&language=en_US)