---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c00fd76548b5eeea6ac23f2db4f08c687824810c900099a0ed54539b30374378
title: How Governance Applies Policies in Agentforce Vibes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lifecycle_center_governance_vibes_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_vibes_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68772ba22111e700f8bcd524f0cfbbf252085f2a4c679b662f4bbeb469c1a2ff
description: Governance policies guide the coding agent's responses. Code Analyzer checks the agent's edits, and the agent attempts to fix violations.
products:
  - Salesforce Platform
release: "264"
---
# How Governance Applies Policies in Agentforce Vibes

Governance policies guide the coding agent's responses. Code Analyzer checks the agent's edits, and the agent attempts to fix violations.

Agentforce Vibes provides the retrieved governance policies to the coding agent as instructions. When you send a prompt, the agent applies the relevant policies and can explain which policies shaped its response.

## How the Agent Fixes Violations

If Agentforce Vibes prompts you to install or update Salesforce Code Analyzer, complete the setup and reconnect to your development sandbox.

When the coding agent edits files, Governance runs the applicable rule enforcements. A rule in shadow mode stays in the policy list. Shadow mode logs the violation and does not prevent the action.

For Code Analyzer enforcements:

- The agent edits files in response to your prompt.
- Code Analyzer scans the edited files.
- If the scan finds violations, the agent attempts to fix them.
- Code Analyzer scans the files again to check the fixes.
- If the scan reports no violations, the agent's edits stay in place.

The agent attempts to fix violations up to three times. If violations remain after three attempts, or if an error occurs, Agentforce Vibes reverts the file edits from that prompt.

## Policy Updates and Org Switches

An open chat keeps the policies loaded when that chat started. Policy changes in the Lifecycle Center hub org apply to new Agentforce Vibes chats. After you switch orgs, or after an admin updates policies, start a new chat.

#### See Also

- [Rule Enforcements](https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_enforcements.htm&release=264.0.0&type=5 "Each Governance rule maps to an enforcement that checks coding agent activity against that rule.")
- [View Governance Policies in Agentforce Vibes](https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_vibes_view_policies.htm&release=264.0.0&type=5 "Review governance policies in the Agentforce Vibes Toolkit to understand the instructions that guide the coding agent's work.")
- [View active policies in Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-ai-governance.html)