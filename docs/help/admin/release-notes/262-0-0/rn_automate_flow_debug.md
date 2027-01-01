---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c175e72e7a55d4e40cdae4e8c45aca44cb5c812bf6f944642a181b0164ecd5e
title: Flow Testing and Debugging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_debug.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_debug.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 415ab09be7368379cce074ed64af1d11d06355fe154e133553206f835f746f22
description: Visualize the execution path when testing screen flows. Troubleshoot and fix errors with Agentforce (beta).
products:
  - Cross Cloud
release: "262"
---
# Flow Testing and Debugging

Visualize the execution path when testing screen flows. Troubleshoot and fix errors with Agentforce (beta).

- **[Visualize the Execution Path When Testing a Screen Flow](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_visualize_testing_path.htm&release=262.0.0&type=5)**  
    Trace your screen flow’s path directly on the canvas to understand how it’s running. Now, when you finish manually testing a screen flow, the canvas highlights the path that the flow took. Previously, the flow test didn't show the path after it finished. The execution path shows when the flow test reaches one of these states: Completed, Paused, Waiting, or Error. The path leads to all elements touched during the flow execution, even if they weren’t part of the completed path.
- **[Troubleshoot and Fix Flow Errors with Agentforce (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_troubleshoot_and_fix_flow_errors_with_agentforce_beta.htm&release=262.0.0&type=5)**  
    Use generative AI to diagnose design-time issues in saved flows and run-time failures in active flows. Identify the root cause of errors and understand remediation options in natural language by using Ask Agentforce (beta). Use the Fix issue option for AI to automatically fix the flow and avoid manual troubleshooting.
- **[Review Flow Errors and Warnings with the Redesigned Validation Panel](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_redesigned_validation_panel.htm&release=262.0.0&type=5)**  
    Focus on building flows without constant validation interruptions. The validation panel now stays closed when you open a draft flow so that you can review errors and warnings only when you’re ready. The redesigned panel shows issues in organized cards grouped by element. Click a card title to open that element’s property panel and fix the issue. Consistent validation patterns across all elements make handling errors more predictable in Flow Builder.