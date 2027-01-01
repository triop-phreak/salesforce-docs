---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d480d7e340143f28441a156ffeba749e2fe5301cc1f11f805535f214564206eb
title: The Summarize Case Quick Action for Service Assistant Is Being Retired
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sra_scqa.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_scqa.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a104a697409e5333764b056b039374550da3dab18445be10fe465563c607058
description: The Summarize Case quick action that appears in the steps of guidance service plan for Service Assistant for Case is being retired starting June 30, 2026 due to the retirement of Work Summaries for Case. After the quick action is retired, you can't summarize a case directly from a plan step or the post or feed tabs. Instead, use the Enhanced Summaries component to draft case summaries that include service plan information.
products:
  - Cross Cloud
release: "262"
---
# The Summarize Case Quick Action for Service Assistant Is Being Retired

The Summarize Case quick action that appears in the steps of guidance service plan for Service Assistant for Case is being retired starting June 30, 2026 due to the retirement of Work Summaries for Case. After the quick action is retired, you can't summarize a case directly from a plan step or the post or feed tabs. Instead, use the Enhanced Summaries component to draft case summaries that include service plan information.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with the Einstein for Service, Agentforce for Service, and Agentforce 1 add-ons.

**Feature Support:** This change applies to Service Assistant for Case with guidance plans.

**When:** The Summarize Case quick action is retired starting June 30, 2026.

**Why:** Due to the Work Summaries for Case (Beta) retirement and replacement with Enhanced Summaries, the Summarize Case quick action is no longer supported in Service Assistant. However, the invocable action included in the Summarize Case for Service Assistant prompt template is still supported and can be used in the new Enhanced Summaries component.

**How:**

- Enable Enhanced Case Summaries and add the component to the case record page. See [Set Up Enhanced Summaries](https://help.salesforce.com/s/articleView?id=service.enhanced_summaries_set_up.htm&language=en_US&type=).
- If you haven’t already, [Set Up the Summarize Case Prompt Template for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_sc_pt.htm&type=5&language=en_US). The steps provide guidance for creating a version of the Summarize Case prompt template and adding Service Assistant-specific prompt text and the `getPlanDataEnhanced.servicePlanInfo` invocable action. When configured, the Enhanced Summaries component includes service plan information in the summary.

#### See Also

- [_Salesforce Help_: Work Summaries for Case (Beta) Is Being Retired](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_case_summaries_beta_retirement.htm&language=en_US)
- [_Salesforce Help_: Enhanced Summaries](https://help.salesforce.com/s/articleView?id=service.generative_ai_enhanced_summaries.htm&language=en_US)