---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11b243e8d6d36a911af02db57e4d4988f35b223b7dd9bf4382ebe37ce9f7e269
title: Troubleshoot and Fix Flow Errors with Agentforce (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_builder_troubleshoot_and_fix_flow_errors_with_agentforce_beta.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_troubleshoot_and_fix_flow_errors_with_agentforce_beta.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed634dadafc9b794f6ac3129f9e1969c6b6481507b59a49a8e9f8e0ac1340e85
description: Use generative AI to diagnose design-time issues in saved flows and run-time failures in active flows. Identify the root cause of errors and understand remediation options in natural language by using Ask Agentforce (beta). Use the Fix issue option for AI to automatically fix the flow and avoid manual troubleshooting.
products:
  - Cross Cloud
release: "262"
---
# Troubleshoot and Fix Flow Errors with Agentforce (Beta)

Use generative AI to diagnose design-time issues in saved flows and run-time failures in active flows. Identify the root cause of errors and understand remediation options in natural language by using Ask Agentforce (beta). Use the Fix issue option for AI to automatically fix the flow and avoid manual troubleshooting.

**Where:** This change applies to Lightning Experience in Essentials, Pro Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 Editions. Verify Agentforce 1 editions feature availability with your account executive.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Ask Agentforce is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**How:** To use the Agentforce side panel for the first time, provision and turn on [Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US&type=5), enable Agentforce from Agentforce Agents in Setup, and then turn on [Einstein generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US). Next, open any flow, open the Einstein side panel, and click **Migrate to Agentforce**.

![The Einstein side panel with the Migrate to Agentforce button highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/rn_automate_flow_builder_migrate_to_agentforce.png)

If you previously used the Agentforce side panel, first deactivate and delete your existing Flow Automation Agent. From Setup, in the Quick Find box, enter Agentforce Agents, and then select **Agentforce Agents**. Open the more actions menu for the Flow Automation Agent, select **Open in Builder** (1), and deactivate the agent. Exit Agentforce Builder, and from the more actions menu for the Flow Automation Agent, delete the agent (2).

![The Flow Automation Agent in setup with the options to open the agent in builder and delete the agent highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/rn_automate_flow_builder_deactivate_agent.png)

Then, open any flow in Flow Builder, open the Einstein panel, and click **Migrate to Agentforce**.

To debug a saved flow or a failed active flow, debug the flow. From the debug details panel, click **Ask Agentforce (Beta)** and turn it on.

![Ask Agentforce button in the Debug Details panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/rn_automate_flow_builder_ask_agentforce.png)

Review the AI-generated root cause analysis of the problem (1). If AI can automatically fix your flow, click **Fix issue** (2).

![AI-generated debug analysis of the problem with the Fix Issue button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/rn_automate_flow_builder_fix_issue.png)

The flow is updated with the fixes on the canvas. Save the updated flow as a new version. If AI can't fix the flow, it provides steps to fix it. Make the changes manually. Save the updated flow as a new version. Optionally, run the debug again. For record-triggered flows, optionally click **Convert to Test** to convert the debug run to a test and add assertions to prevent future failures.

#### See Also

- [Set Up the Agentforce Panel Without Admin Configuration](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_agentforce_panel_setup.htm&release=260&type=5&language=en_US)
- [_Salesforce Help_: Troubleshoot Flow Errors with Agentforce](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_troubleshoot_flow_errors_with_agentforce.htm&type=5&language=en_US)