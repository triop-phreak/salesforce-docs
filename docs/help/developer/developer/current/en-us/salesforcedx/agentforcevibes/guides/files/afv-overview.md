---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 365f2a250dec995004ce6f28c81fc63a229a5530ce4352884807e5fa8c8a9e85
title: Overview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/agentforcevibes/guides/files/afv-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1d58b111d27854aa2a4edbdd46fe585b153bff6821109688eb48b5cd766c0c8
products:
  - Agentforce
---
# Overview

Welcome to the next generation of AI-driven development! The all-new Agentforce Vibes is re-engineered from the ground up to bring you smarter, faster, and far more powerful agentic capabilities. It's built on Salesforce’s Coding Agent Platform, powered by the robust Claude and Mastra agent orchestration engines.

This secure, AI-powered developer tool is available as an easy-to-install VS Code extension. You can grab it right now in the [VS Code](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-einstein-gpt) and [Open VSX](https://open-vsx.org/extension/salesforce/salesforcedx-einstein-gpt) marketplaces as a part of the [Salesforce Extension Pack](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode) and the [Salesforce Extension Pack (Expanded)](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode-expanded) inside the VS Code desktop application, or use it natively right out of the box within the cloud-hosted Agentforce Vibes IDE. Get ready to experience development, unlocked!

Familiarity with VS Code and the Salesforce CLI is assumed.

## Current Capabilities

Agentforce Vibes shifts Salesforce development beyond traditional chat assistants into an autonomous, agent-driven engineering workflow. It coordinates multiple specialized sub-agents, manages end-to-end project planning, optimizes context boundaries, and automatically suggests code completions as you type.

- **Agentic Chat:** Code with ease using an intelligent chat right beside you. Go beyond simple text responses with agentic workflows where Agentforce Vibes takes direct action inside your local environment—executing tasks like analyzing complex code, updating documentation, and orchestrating full-stack changes.
- **Autonomous Sub-Agents & Teams:** Break down multi-part development tasks by assigning them to a network of specialized sub-agents working in parallel. A coordinating lead agent manages dedicated sub-agents focused on specific layers—such as Apex logic, Lightning Web Components (LWC), Jest testing, or SOQL queries. Each sub-agent operates in an isolated context and uses distinct Git worktrees to eliminate workspace conflicts while building out features across the Salesforce stack.
- **Plan Mode**: Maps out complex modifications, reviews metadata, and logs dependencies before changing any local files. No files change until you approve the plan.
- **Richer Agentic UX & Multi-Modality:** Interact more naturally using multi-tab conversation streams, task interruption/resumption capabilities, and visual inputs. You can upload screenshots or diagrams for the agent to interpret, allowing it to translate visual UI layouts and design mockups directly into functional frontend code.
