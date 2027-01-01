---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69cb4d095e57b1c5ec1f80b240ccfd416e76b0fc319e42f32b6cee8fdf53d745
title: Drive Productivity and CRM Automation with Einstein Conversation Insights Data Moving to the Salesforce Platform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sales_eci_summer_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_eci_summer_migration.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a573f3ea450590eed0cbbc6982cc225fa552252ee86d25a1808caf597e33a0c
description: We’re migrating Einstein Conversation Insights (ECI) data to the Salesforce Platform for all ECI customers who aren’t on the platform. With this migration, your ECI data, including call transcripts and AI-generated insights, is stored natively on the Salesforce Platform. Get your transcripts processed quickly and use CRM automation tools like Flow, Apex, and Prompt Builder.
products:
  - Cross Cloud
release: "262"
---
# Drive Productivity and CRM Automation with Einstein Conversation Insights Data Moving to the Salesforce Platform

We’re migrating Einstein Conversation Insights (ECI) data to the Salesforce Platform for all ECI customers who aren’t on the platform. With this migration, your ECI data, including call transcripts and AI-generated insights, is stored natively on the Salesforce Platform. Get your transcripts processed quickly and use CRM automation tools like Flow, Apex, and Prompt Builder.

**Where:** This change applies to Einstein Conversation Insights in Starter, Pro, Enterprise, Performance, Unlimited, and Agentforce 1 Sales editions.

**When:** Starting in May 2026, ECI data migration to the Salesforce Platform begins on a rolling basis. Data is stored natively in standard Salesforce objects and counts toward your organization’s data storage capacity.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Analytics for Conversation Insights is scheduled for retirement in Summer ’26. To view current conversation data and trends, use standard Salesforce Reports. For more information, see [Custom Report Types](https://help.salesforce.com/s/articleView?id=xcloud.reports_report_type_setup.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note As part of this migration, Vendor Transcript Processing is automatically enabled for your org. For more information, see [Vendor Transcript Processing](https://help.salesforce.com/s/articleView?id=sales.eci_vendor_transcript.htm&language=en_US).

**Who:** This change applies to all orgs where Einstein Conversation Insights was enabled before Spring ’26.

**Why:** Storing ECI data in standard Salesforce objects enables deeper integration with Salesforce tools and workflows. With your data in the Salesforce Platform, you can:

- Reference conversation data directly in Flow, Apex, and Prompt Builder to create alerts, update records, and trigger actions based on specific insights
- Query and report on conversation data by using standard Salesforce reporting tools
- Run models and draw new inferences to provide valuable intelligence for your sales organization

**How:** Your org is migrated automatically on a scheduled basis. No action is required, but we recommend:

- Reviewing your ECI configuration before migration to make sure that settings are up to date
- If your org previously used Analytics for Conversation Insights, recreate your reports by using Custom Report Types after migration

#### See Also

- [_Knowledge Article:_ Conversational Intelligence Migration FAQs](https://help.salesforce.com/s/articleView?id=005317123&type=1&language=en_US)
- [_Salesforce Help:_ Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_intro.htm&type=5&language=en_US)
- [_Salesforce Help:_ Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)