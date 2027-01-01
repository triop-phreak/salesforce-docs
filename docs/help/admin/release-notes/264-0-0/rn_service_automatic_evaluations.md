---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af6f305602f33952934c4d2efd1f24f2364c57ede64ce93f6f4e91d6bc6370f8
title: Test a Help Agent with Automatic Evaluations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_service_automatic_evaluations.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_service_automatic_evaluations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 422b66c76ed962fe518d9274fad249cc133427abb213579548a98aa18681b785
description: Before you launch a Help Agent to customers, run evaluations to test whether it can handle customer requests effectively. After you ground Help Agent on one of the knowledge source options, Salesforce automatically runs 20 AI-generated test cases across Knowledge and other subagents like Case Management and Escalation. You can also create and run evaluations under the Evaluations subtab for each Help Agent.
products:
  - Cross Cloud
release: "264"
---
# Test a Help Agent with Automatic Evaluations

Before you launch a Help Agent to customers, run evaluations to test whether it can handle customer requests effectively. After you ground Help Agent on one of the knowledge source options, Salesforce automatically runs 20 AI-generated test cases across Knowledge and other subagents like Case Management and Escalation. You can also create and run evaluations under the Evaluations subtab for each Help Agent.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Einstein for Service, Agentforce for Service, and Agentforce 1 editions. The Help Agent add-on license is required. Testing Center is available in beta.

**Who:** To view evaluations on the Evaluations subtab in the Help Agent tab, users need the View Help Agents permission set.

**How:** After you add an agent to a channel during agent setup, the initial test results appear on the Chat with Your Agent page. To view detailed results, click **Testing Center**.

![The initial test results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/service/help_agent_initial_test_results.png)

To view or rerun any test suite, go to the Help Agent tab, open the agent, and select **Evaluations**. The initial test suite is named Basic Evaluation.

![The chart and table provide a run history of the selected evaluation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/help_agent_evaluation.png)

#### See Also

- [_Salesforce Help_: Evaluate Your Help Agent](https://help.salesforce.com/s/articleView?id=service.help_agent_evaluate.htm&language=en_US)