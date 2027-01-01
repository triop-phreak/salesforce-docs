---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd85ee09d95e96cb754c072a287d54dd13cd2a7f12f813c11294e64c71a65c00
title: Update Screen Flows with Natural Language Prompts (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_builder_update_screen_flows_with_natural_language_prompts.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_update_screen_flows_with_natural_language_prompts.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69987165f5381ee8c8b9e3bece4f751d6e99636a6727a9478c8c7f1bd7f86cab
description: Iterate quickly on user-facing screen flows and reduce the risk of manual configuration errors. Previously, you could use AI to modify record-triggered, schedule-triggered, external system change-triggered flows, and flows that use connectors as actions. Now, use generative AI to modify your existing screen flows by describing the changes with natural language prompts in the Agentforce panel. Add, remove, or change screen and action elements without manually adjusting logic in Flow Builder.
products:
  - Cross Cloud
release: "262"
---
# Update Screen Flows with Natural Language Prompts (Beta)

Iterate quickly on user-facing screen flows and reduce the risk of manual configuration errors. Previously, you could use AI to modify record-triggered, schedule-triggered, external system change-triggered flows, and flows that use connectors as actions. Now, use generative AI to modify your existing screen flows by describing the changes with natural language prompts in the Agentforce panel. Add, remove, or change screen and action elements without manually adjusting logic in Flow Builder.

**Where:** This change applies to Lightning Experience in Essentials, Pro Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions. Verify Agentforce 1 editions feature availability with your account executive.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Evolving flows with Agentforce is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**How:** To use the Agentforce panel for the first time, provision and turn on [Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US&type=5), and then turn on [Einstein generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US). From Setup, go to the Process Automation Settings page and select **Agentforce flow automation (Beta)**. Next, open any flow, click ![The Einstein icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/rn_automate_flow_builder_einstein.png), and then click **Migrate to Agentforce**.

![The Einstein side panel with the Migrate to Agentforce button highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/rn_automate_flow_builder_migrate_to_agentforce.png)

If you previously used the Agentforce panel, open a preexisting screen flow, open the panel, and describe the modifications you want to make. To prevent manual conflicts, the flow locks while Agentforce generates the changes. If the changes don’t meet your requirements, revert the most recent modification.

#### See Also

- [_Salesforce Help_: Evolve a Flow with Agentforce](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_evolve_flow_with_einstein.htm&type=5&language=en_US)