---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9c1b587ca7bc5f862f4beaa3531399f238928ae178dca0b9f7c04cb8e8031e7
title: "Use Case: Summarize Cases (Service)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_service_use_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_service_use_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc3d25fc02015b1a38ae681258d367779abed70eeb22ab3cc734bf1327eaba54
description: See how a customer support team registers, scopes, tests, and audits a Case Summary agent that signs in through its enterprise identity provider.
products:
  - Salesforce Platform
release: "264"
---
# Use Case: Summarize Cases (Service)

See how a customer support team registers, scopes, tests, and audits a Case Summary agent that signs in through its enterprise identity provider.

## Scenario

Before the holiday peak, Northern Trail Outfitters (NTO) expects about 1,500 cases a day, and its 60 support reps average 14 minutes of handle time per case. To speed up triage, the support operations team built a Case Summary agent in Claude. The agent summarizes case histories, extracts customer sentiment from recent case comments, and shows relevant knowledge articles in the rep's Claude window.

Cases contain sensitive customer data, such as billing history, contact details, and personally identifiable information (PII). Security audits the agent before it reaches production data. If the review stalls, handle times stay high at peak, and reps copy customer transcripts into unapproved AI tools.

Security approves the agent only if the support operations and admin teams show that:

- The agent signs in through NTO's identity provider, Okta, and Security can link each action to a verified user and an accountable support operations owner.
- The agent only reads cases, and it can't change case status, edit comments, escalate records, or email customers.
- The team can review which customer records the agent accessed.

## How the Team Gets the Agent Approved

Here's how the team uses the Headless Toolkit App to register the agent with Okta sign-in, limit it to read-only case data, test it, and review its activity.

Before registering, the admin connects NTO's Okta identity provider, creates a read-only scope in **Agent Access**, and creates a permission set called `Case Summary Assistant Access`.

1. **Register the agent.** In **Agent Identity**, the admin registers the agent as `Case Summary Assistant` and names the support operations lead as its accountable owner under **Managed By**. The admin selects **With third-party identity provider (Enterprise-Managed Authorization)** and connects Okta, so the agent follows NTO's corporate sign-in policies, such as multi-factor authentication (MFA).
2. **Scope the agent's access.** The admin assigns a scope with read-only access to `Case`, `Contact`, and `Knowledge__kav` (Knowledge Articles) objects. The admin leaves edit, create, and delete off. The agent can't close a case, reassign an owner, or email a customer. The admin picks the permission set in the same registration.
3. **Test the agent.** The admin tests the agent as a rep before rollout. The agent summarizes a test case, but it refuses to change the case or return a restricted field.
4. **Review the agent's activity.** Security reviews the traces in **Agent Tracing (Beta)** weekly and during customer access reviews. The traces show each tool call with the user, the time, and the request.

## What Goes Wrong Without a Scope

Without a scope, the agent uses the signed-in user's permissions. When the model misreads a request to summarize a case as an instruction to change it, the agent can close a high-priority case or reassign it out of the queue. The agent can also overwrite a description with incomplete notes.

With a read-only scope, NTO keeps customer records intact, protects its service level agreements (SLAs), and prevents unauthorized automated messages, even when the agent misreads a prompt.

## The Result

Security clears the agent for production before peak season. Reps read short case summaries in Claude instead of long case histories, so NTO expects lower handle times and better management of peak case volume. NTO keeps control, auditability, and protection over customer data.