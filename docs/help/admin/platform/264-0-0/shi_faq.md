---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad180c2ace3cf8722834a08f2c5681b0d42efe672e2f1fe668d90d92ad12dc9a
title: Salesforce Health Insights FAQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/shi_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.shi_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f44cebb1612c714a5f38473cdfe2cf6bc10bba25c9b80e0176a99782779b889a
description: Get answers to common questions about access, permissions, integrations, and the relationship between Salesforce Health Insights and other Salesforce tools.
products:
  - Platform
release: "264"
---
# Salesforce Health Insights FAQ

Get answers to common questions about access, permissions, integrations, and the relationship between Salesforce Health Insights and other Salesforce tools.

## Who can access Salesforce Health Insights, and what about Signature trials?

Salesforce Health Insights is available to Signature Success Plan customers. Customers can check their Success Plan on the [My Success Plan page](https://help.salesforce.com/s/success-plan). During a Signature trial, access follows the Signature entitlement. After the trial ends, the same rules apply. Premier and Standard Success Plans don't have access.

## How can a Salesforce admin grant access to others in the org?

Users with Customize Application or Modify All Data permissions (in practice, your Salesforce admin) have access by default. To grant access to others, the admin assigns two system permissions through a permission set.

- **View Health Assessments**: lets the user open Salesforce Health Insights and view all pillars and findings (read-only).
- **Manage Health Assessments**: adds the ability to disposition findings and track remediation.

1. From Setup, go to **Permission Sets** and create a new permission set or open an existing one.
2. Open **System Permissions** and turn on **View Health Assessments**. Also turn on **Manage Health Assessments** if the user needs to act on findings.
3. Click **Save**, then click **Manage Assignments**, and add the appropriate users.

Limit access to technical personas (Admins, Developers, Architects, Security Professionals, and Solution/Business Owners) because findings expose details of your org's security configuration.

## Can admins turn off the agentic experience while keeping the dashboards?

At general availability, Salesforce Health Insights has no setting to turn off only the agent while keeping the dashboards.

- **Commercial orgs**: Winter '27 automatically enables the Agentforce platform setting for orgs entitled through Foundations, and Salesforce removes the toggle from Setup. The Salesforce Health Insights agent appears whenever Agentforce is on.
- **GovCloud orgs**: the agent stays off unless the admin manually turns on Agentforce Agents.

Your Salesforce admin controls who can open Salesforce Health Insights through the View/Manage Health Assessments permissions. Users without those permissions don't see Salesforce Health Insights or its agent. The dashboards and findings don't depend on the agent.

## Can I download or share a Salesforce Health Insights report?

Yes. Export a .csv or .pdf report from the Salesforce Health Insights page to share or keep for your records.

## Will I be automatically notified if my signals or findings change?

There's no automatic alerting when your signals or findings change. Check back in the app periodically to see your latest status.

## Can I see Salesforce Health Insights across multiple orgs at once?

No. Salesforce Health Insights analyzes one org at a time.

## If a customer has marked Security Health findings as remediated or dispositioned, will that transfer?

Dispositions and remediation status carry over from Security Health Review (SHR) to the Salesforce Health Insights Security domain. After SHR retires, that history is preserved in Salesforce Health Insights. If a finding looks un-dispositioned, run a fresh scan.

## Why are dispositions limited to Security findings?

Dispositions (for example, Accept Risk, Mitigated) are available only for Security findings at general availability because they're tied to an established security program. No equivalent program is linked to Process Automation, Agentic Readiness, or other domains yet. If the disposition option doesn't appear in Security findings, check that the Manage Health Assessments permission is assigned.

## As a GovCloud customer, what should I know about the AI agent in Salesforce Health Insights?

- **Architecture**: Salesforce Health Insights is GVAT-approved. Salesforce doesn't share architecture and data-flow diagrams externally.
- **LLM**: the Salesforce Health Insights agent runs on the same Agentforce platform and LLM path as any other Agentforce agent. There's no separate LLM gateway and no additional third-party model.
- **Data scope**: Salesforce Health Insights doesn't use customer data. Only org metadata and configuration are processed, such as security settings, permission and sharing configuration, and automation. GovCloud orgs get Implementation Health only. Product Adoption isn't available there.
- **Ownership**: Salesforce builds, hosts, and maintains Salesforce Health Insights and its agent. There are no customer-managed or third-party components to procure or approve.
- **Enablement**: in GovCloud, the agent is off unless the admin manually enables Agentforce Agents. Access is controlled locally through the View/Manage Health Assessments permissions.

## Which headless integrations are generally available?

Salesforce Health Insights data is available through the Model Context Protocol (MCP). MCP documentation is coming soon. Microsoft Teams isn't part of general availability.

## Does Salesforce Health Insights require Agentforce, and what does it cost?

Only the agentic features require Agentforce Agents. Without Agentforce, you get dashboard-only access to Product Adoption and Implementation Health. If your company policy prohibits agentic features, deactivate Agentforce and the dashboards still work.

Agentforce is included at no cost through Salesforce Foundations. If you have Salesforce Foundations, Salesforce automatically enables Agentforce Agents. If you don't have it, add the $0 Salesforce Foundations SKU in Setup (Enterprise Edition or above) or through your account executive. GovCloud customers turn on Agentforce Agents manually. Agentic access to Salesforce Health Insights doesn't consume Agentforce credits.