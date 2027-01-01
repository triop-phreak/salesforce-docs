---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 463c4abbe2907cbddb84e793a64ad90489f3c86001c2d6dce33c91380912f134
title: Governance for Agentforce Vibes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lifecycle_center_governance_agentforce_vibes.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_agentforce_vibes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 940b3a6ea75144082f6e4df3417f6c1b39925118e8684771d19d514b4369c546
description: Lifecycle Center Governance guides agentic development in Agentforce Vibes. Admins manage the policies and rules in the Lifecycle Center hub org.
products:
  - Salesforce Platform
release: "264"
---
# Governance for Agentforce Vibes

Lifecycle Center Governance guides agentic development in Agentforce Vibes. Admins manage the policies and rules in the Lifecycle Center hub org.

The hub org is the Salesforce org where an admin turns on Lifecycle Center Governance and manages its policies and rules. Connected development sandboxes retrieve those policies from the hub org.

A developer uses a development sandbox connected to the hub through DX Inspector. DX Inspector is the tool an admin uses to connect that sandbox to the hub org. In Agentforce Vibes, the developer reviews the policies that guide the coding agent's work.

## Admin Setup in Lifecycle Center

A user with the Lifecycle Center Admin permission set turns on Governance in the Lifecycle Center hub org. See [Enable Lifecycle Center Governance](https://help.salesforce.com/s/articleView?id=platform.devops_center_governance_enable.htm&release=264.0.0&type=5 "Enable Lifecycle Center Governance to unlock policy controls in your org and start enforcing policies across coding agents.").

Before developers see policies in Agentforce Vibes, an admin connects the development sandbox to the Lifecycle Center hub org through DX Inspector. The admin configures the required named credentials in the sandbox. A named credential stores the authentication details the sandbox uses to retrieve policies from the hub org.

Policies remain in the Lifecycle Center hub org. The sandbox retrieves the hub org's active policies and rules. For the editions that require API access for this connection, see [API access requirements](https://developer.salesforce.com/docs/platform/api-rest/guide/intro-rest-compatible-editions.html).

## How Governance Connects to Agentforce Vibes

When you set your development sandbox as the default org in VS Code, Agentforce Vibes retrieves the hub org's governance policies through that connection. Agentforce Vibes passes those policies to the coding agent as instructions.

When you send a prompt, the agent applies the relevant policies and can identify the policies that shaped its response.

- **[Connect Agentforce Vibes to Your Development Sandbox](https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_vibes_connect_sandbox.htm&release=264.0.0&type=5)**  
    Select your development sandbox as the default org in VS Code so Agentforce Vibes retrieves policies from your Lifecycle Center hub org.
- **[View Governance Policies in Agentforce Vibes](https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_vibes_view_policies.htm&release=264.0.0&type=5)**  
    Review governance policies in the Agentforce Vibes Toolkit to understand the instructions that guide the coding agent's work.
- **[How Governance Applies Policies in Agentforce Vibes](https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_vibes_how_it_works.htm&release=264.0.0&type=5)**  
    Governance policies guide the coding agent's responses. Code Analyzer checks the agent's edits, and the agent attempts to fix violations.