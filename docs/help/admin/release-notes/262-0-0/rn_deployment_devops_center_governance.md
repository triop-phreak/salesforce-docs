---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96d6786e717018d7ef248f1917914d4504f23e87dac898cb10f8b7ca94af7b51
title: Set Coding Agent Guardrails with DevOps Center Governance (Developer Preview)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_deployment_devops_center_governance.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_deployment_devops_center_governance.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15d5b03bc52116d73a10ac4521a7da69d3c06650c5d9f2a9844cb7ae469f963c
description: Six predefined policies are available out of the box. They cover critical risks such as SOQL injection, unauthorized data access, destructive commands, and direct deployments to production.
products:
  - Cross Cloud
release: "262"
---
# Set Coding Agent Guardrails with DevOps Center Governance (Developer Preview)

Six predefined policies are available out of the box. They cover critical risks such as SOQL injection, unauthorized data access, destructive commands, and direct deployments to production.

Govern how coding agents operate across your Salesforce org with DevOps Center Governance. This feature provides a centralized policy enforcement layer. It guides coding agents and developer actions that violate your organization's security and compliance rules across Agentforce Vibes coding agents— at the point of action.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note In this release, all policies are Salesforce-defined and apply to Agentforce Vibes coding agents. Governance must be configured from the Hub org. Sandbox orgs are connected to the Hub org to import governance policies.

**Where:** This change applies to Lightning Experience in **Professional** (API access required), **Enterprise**, **Performance**, **Unlimited**, and **Developer** editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note This change is in developer preview and is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement, if executed by Customer. Its use is at the Customer's sole discretion.

**When:** This change is available on a rolling basis starting July 31, 2026.

**Who:** This change is available to users with a DevOps Center Admin permission set to enable policies. Agentforce Vibes users to view active policies in read-only mode.

**Why:** As AI tools become capable of writing code, deploying changes, and running commands autonomously, organizations need a reliable way to ensure those actions stay secure and compliant. DevOps Center Governance guides coding agents to enforce your rules automatically, without requiring developers to manually apply standards each time.

**How:** In the next-generation DevOps Center **Home** tab, click **Manage Features**, and then turn on **Governance**. View **Policy Controls** in the **Governance** tab.

#### See Also

- [_Salesforce Help:_ Get Started with Governance](https://help.salesforce.com/s/articleView?id=platform.devops_center_governance_overview.htm&type=5&language=en_US)