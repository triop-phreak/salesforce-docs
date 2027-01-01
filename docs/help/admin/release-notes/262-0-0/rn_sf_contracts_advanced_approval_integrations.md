---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b310e64141d3c84336101c08ae5c29020a1e62a53b351f266181ee395592ec94
title: Route Contract Approvals with Advanced Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sf_contracts_advanced_approval_integrations.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_contracts_advanced_approval_integrations.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44b17004cc059efe64a32019424a2f855c548ae0703f34b2e00240c20d8d01b7
description: Manage complex contract approval workflows by using Advanced Approvals with Salesforce Contracts. Route approvals through multilevel chains, conditional routing based on contract fields such as contract value, and approval groups such as legal or finance teams. Approvers receive notifications and approve or reject contracts directly from email.
products:
  - Cross Cloud
release: "262"
---
# Route Contract Approvals with Advanced Approvals

Manage complex contract approval workflows by using Advanced Approvals with Salesforce Contracts. Route approvals through multilevel chains, conditional routing based on contract fields such as contract value, and approval groups such as legal or finance teams. Approvers receive notifications and approve or reject contracts directly from email.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Advanced or Salesforce Contracts license.

**Who:** To configure and manage advanced approval flows, such as review, recall, cancel, override, and reassign, you need the CLM Admin permission set license. To submit, recall, review, and reject approvals, users need a CLM Runtime permission set license.

**Why:** Contract approval processes often involve multiple stakeholders and different approval paths depending on business rules. For example, contracts above a defined price threshold can require approval from both legal and sales managers before moving to a final approval step by a sales vice president. Advanced Approvals supports these multistage approval scenarios with parallel and serial approval steps.

**How:** Create an approval workflow by configuring Advanced Approvals configuration in Revenue Management. Create a contract type configuration for the Advanced Contract Approval Flow. Submitting a contract for approval starts the Advanced Approvals process instead of the standard platform approval process.

#### See Also

- [_Salesforce Help_: Contract Approval Processes in Salesforce Contracts](https://help.salesforce.com/s/articleView?language=en_US&id=ind.sf_contracts_approvals_concept.htm&type=5)