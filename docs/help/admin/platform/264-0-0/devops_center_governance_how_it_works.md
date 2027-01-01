---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fdbc6d4e099e6300d8c2dbf56dd30e6dab565b90c3de17e32bec6db1cecc970
title: How Lifecycle Center Governance Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_governance_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_governance_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c37a9b51191761c595c3e2afb5b098392ecd7b3370cd5b87858f1bf2952fc003
description: Policies are the foundation of how Governance works. Each policy consists of a set of rules—each rule targeting a specific risk area and defining what gets prevented.
products:
  - Salesforce Platform
release: "264"
---
# How Lifecycle Center Governance Works

Policies are the foundation of how Governance works. Each policy consists of a set of rules—each rule targeting a specific risk area and defining what gets prevented.

Lifecycle Center Governance evaluates coding agent actions in real time, preventing policy violations at the point of action before they reach your environment.

## Policies and Rules

Policies are the foundation of how Governance works. Each policy consists of a set of rules—each rule targeting a specific risk area and defining what gets prevented. Policies are organized into 10 categories: Security, Quality, Agent behavior, Operational, Performance, Architecture, Testing, Compliance, Agent oversight, and AI models. This structure makes it easy to understand what each policy enforces and why.

All policies are active and all rules are enabled by default when you activate Governance. You can deactivate a policy or enable or disable individual rules to tailor what's enforced in your org.

Every time a coding agent performs an action, Governance evaluates it against every active rule. If no violation is found, the action proceeds without interruption. If a violation is detected, Governance prevents the action and returns a structured response—explaining what was violated and recommending a compliant alternative.

## Enforcements

Each rule maps to one or more enforcements that carry it out. See [Lifecycle Center Governance Enforcements](https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_enforcements.htm&release=264.0.0&type=5 "Each Governance rule maps to an enforcement that checks coding agent activity against that rule.").

Governance applies to Agentforce Vibes coding agents. For details on setup and policy retrieval, see [Governance for Agentforce Vibes](https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_agentforce_vibes.htm&release=264.0.0&type=5 "Lifecycle Center Governance guides agentic development in Agentforce Vibes. Admins manage the policies and rules in the Lifecycle Center hub org.").