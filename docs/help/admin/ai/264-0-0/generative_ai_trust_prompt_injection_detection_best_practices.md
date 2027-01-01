---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b54a7879727cfd45fca8bf7a664d4b8d5d46e344dd937daaffcc8524b7ecaf60
title: Best Practices for Prompt Injection Defense
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_trust_prompt_injection_detection_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_prompt_injection_detection_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 658289bfbe4710e39f61b6f31790821d3e0330a8c654804b411fc2a3140f579b
description: To maximize defense against prompt injection attacks, toxicity, and other adversarial actions, we recommend following these practices.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Best Practices for Prompt Injection Defense

To maximize defense against prompt injection attacks, toxicity, and other adversarial actions, we recommend following these practices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with an Einstein for Sales, Einstein for Platform, Einstein for Service, Einstein 1 Service, or Einstein GPT Service add-on. To purchase add-ons, contact your Salesforce account executive.</td></tr></tbody></table>

## Harden Agent Configurations

A surgical definition of an agent's scope is the most effective way to limit the blast radius of any potential prompt anomaly.

- **Scope safety classifications narrowly:** Create targeted safety classifications for specific business functions, like _Service\_Case\_Triage_, rather than single, broad assistants. Keep instructions explicit regarding context. For more information, see [Tune Agentforce Safety Classifications.](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-safety-protections.html)
- **Enforce system prompt boundaries:** Frame external records and user inputs explicitly as data variables within your prompt templates and instructions.
- **Set domain allowlists for web retrieval:** Restrict agentic web search actions to specific allowed domains using URL allowlisting to prevent indirect injection from untrusted websites.

## Enforce Deterministic Platform Governance

Deterministic platform permissions provide the absolute safety net. If the agent user cannot access a record or field, no prompt can change that fact.

- **Use dedicated execution identities:** Create a unique, dedicated integration or service user identity for each agent.
- **Apply minimum-level permission sets:** Clone standard permission sets to create custom definitions. Enable read-only access by default and edit or create only where explicitly required by the workflow, such as creating a Case). Never assign "View All Data" or "Modify All Data" permissions.
- **Configure field-level security (FLS):** Restrict read and write access to sensitive fields, such as social security numbers or financial details. If the agent user identity lacks FLS access, data cannot be extracted via prompt injection.
- **Enforce low-level security via sharing rules:** Set default critical object permissions to private and use explicit sharing rules to limit accessible records to the agent's designated territory or scope.

## Restrict Actions and External Egress

If an injected instruction compromises an Apex action, platform egress controls are the last line of defense against data being transmitted to unapproved servers.

- **Audit all external endpoints:** Only bind the precise Apex classes, Flows, or prompt templates required to fulfill the assigned subjects. Conduct a quarterly review, remove all unused actions, and ensure they use static allowlists, not wildcard domains (example: [api.equifax.com](http://api.equifax.com), not \*.[equifax.com](http://equifax.com))
- **Review trusted URLs for content exfiltration defense quarterly:** Review the list of Trusted URLs quarterly. If your agent isn’t required to display external links in its LLM-generated content, don't add URLs for agentic use.

## Monitoring, Observability, and Threat Detection

Visibility is a key requirement for effective incident detection. Organizations must see anomalous behavior as quickly as possible.

- **Enable Trust Layer auditing:** Turn on logging for all Trust Layer events, including prompt injection detection (PID) scores and toxicity alerts. Security teams should review these weekly.
- **Configure transaction security policies:** Implement real-time policies to detect anomalous data access or tool utilization. Start with alert-only policies and transition to block only after tuning.

## Operational Oversight and Forensic Preparation Setup

These configurations add necessary layers of human control and prepare the system for post-incident analysis.

- **Require human-in-the-loop (HITL) for high-risk actions:** Mandate HITL approval gates before agents can execute high-impact operations, such as modifying CRM records or sending external customer emails.
- **Enable field history tracking:** Enable history tracking on all critical objects, such as Opportunity, Account, and Case.
- **Scan third-party tools:** Use Agentforce Registry to scan third-party Model Context Protocol (MCP) servers prior to registration, blocking high-risk external tools before they connect to your org.

## Test and Validate Defenses in Sandbox

Before production deployment, defenses must be validated in a sandbox using automated tools to ensure configured boundaries hold.

- **Use batch evaluations in Agentforce Testing Center:** Use Agentforce Testing Center’s adversarial testing functionality to submit complex prompt injection and model jailbreak attempts at scale. For more information, see [Set Up and Run Tests in Agentforce Studio](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_setup_tests.htm&type=5&language=en_US).
- **Threat modeling with adversarial data:** Use recognized open-source prompt injection datasets, such as those aligned with [OWASP LLM Top 10](https://owasp.org/projects/top-10-for-large-language-model-applications), to create simulated test cases within the Agentforce Testing Center.