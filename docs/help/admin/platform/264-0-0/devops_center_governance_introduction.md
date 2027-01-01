---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5becb0a7e3ef7440bce172c386c13c0f4261aaf7eb0d86bf107a75b79332d8c6
title: What is Lifecycle Center Governance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_governance_introduction.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_governance_introduction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adc73456fcc7e46b3c08e3658aae253f2a2a20af8d9fe996bfd0b46708a72f08
description: Lifecycle Center Governance is a centralized policy enforcement layer built into the Lifecycle Center. Through policy controls, Governance defines what coding agents can do across your org—at the point of action, before violations reach your environment.
products:
  - Salesforce Platform
release: "264"
---
# What is Lifecycle Center Governance

Lifecycle Center Governance is a centralized policy enforcement layer built into the Lifecycle Center. Through policy controls, Governance defines what coding agents can do across your org—at the point of action, before violations reach your environment.

AI tools in development move fast. Without guardrails, coding agent-generated code can introduce security vulnerabilities, bypass data access controls, or skip required quality standards. The faster AI adoption grows, the harder it becomes to maintain consistent, compliant practices across your org.

Governance gives Lifecycle Center admins predefined policies to define and monitor coding agent behavior. All policies are organized into categories and each policy consists of a set of rules that target specific risk areas. Each rule maps to enforcements—such as Code Analyzer checks—that keep coding agents aligned with your org's security and compliance standards. Governance supports Agentforce Vibes coding agents.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note Configure Governance from your production hub org. Sandbox orgs can connect to the hub org to import governance policies.

## What you can do with Lifecycle Center Governance

- **Scale AI adoption without increasing risk.** Governance enforces policies automatically across all coding agents and Lifecycle Center users. Vulnerable code patterns and unauthorized data operations are prevented before they reach your org.
- **Keep production environments safe.** Prevent coding agents from deploying directly outside an approved Lifecycle pipeline. Your release process stays intact, every time.
- **Prevent data loss before it happens.** Destructive commands are prevented before they run. Your org is protected from accidental or unintended data operations at the source.
- **Enforce consistent standards as your team grows.** Policies apply across your entire org the moment you activate them. Governance holds every coding agent-generated change to the same standard, regardless of who initiates it.
- **Move faster with confidence.** Automatic enforcement replaces manual oversight. Developers focus on building, not checking—while admins maintain full visibility.

#### See Also

- [Lifecycle Center Governance Policies](https://help.salesforce.com/s/articleView?id=platform.devops_center_governance_policies.htm&release=264.0.0&type=5 "Lifecycle Center Governance includes a catalog of predefined policies covering the risk areas of AI-assisted development—from security vulnerabilities and unauthorized deployments to code quality and compliance standards.")