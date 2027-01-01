---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79678c0b5026308a059735ca3fab31bae07f7c83427d829a06464e9a2ce64b6f
title: Manage Billing Inquiries Efficiently with Assisted Case Creation and Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_billing_dispute_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_dispute_management.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a8e1cded4c83563c7d947312a08b1bdbe8c047a03bdf86a9302b920500c0a71
description: Empower your customer service representatives to initiate billing disputes directly on behalf of your customers to accelerate the service request intake process, turnaround, and resolution time. Get real-time notifications for new billing cases, view the list of recent billing cases for an account, and track case metrics on the Billing Operations Console. By using these enhancements, your customer service representatives can efficiently track and analyze billing case and dispute patterns, and also generate reports. Assisted case creation drives faster resolutions while also minimizing customer effort by handling the submission and tracking for them.
products:
  - Cross Cloud
release: "262"
---
# Manage Billing Inquiries Efficiently with Assisted Case Creation and Metrics

Empower your customer service representatives to initiate billing disputes directly on behalf of your customers to accelerate the service request intake process, turnaround, and resolution time. Get real-time notifications for new billing cases, view the list of recent billing cases for an account, and track case metrics on the Billing Operations Console. By using these enhancements, your customer service representatives can efficiently track and analyze billing case and dispute patterns, and also generate reports. Assisted case creation drives faster resolutions while also minimizing customer effort by handling the submission and tracking for them.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Billing license.

**Who:** To raise cases and disputes, and resolve them, you need these permissions:

- UnifiedCatalogAgentPsl permission set group
- UnifiedCatalogAgent permission set
- Omnistudio User permission set
- Industry Service Excellence permission set
- Billing Operations User permission set
- Billing Customer Service User permission set

**How:** Configure the Action Launcher component on the Account record page to add the Billing service catalog. Then, search and select the appropriate billing service request, select the customer contact, enter the required dispute details, and raise a case.

To resolve the billing case, use the Resolve Case quick action and follow the service process resolution workflow.

To view billing case metrics, use the Open Billing Cases summary card on the Billing Operations Console.

#### See Also

- [_Salesforce Help_: Manage Billing Disputes](https://help.salesforce.com/s/articleView?id=ind.billing_manage_disputes.htm&language=en_US)
- [Resolve Billing Inquiries with the Billing Service Assistance Agent](https://help.salesforce.com/s/articleView?id=release-notes.rn_rev_agentforce_billing_inquiries.htm&release=262.0.0&type=5 "Provide the Billing Service Assistance Agent to customers, partners, and sales reps. The agent handles common billing inquiries, such as checking account balances, verifying upcoming payment dates, accessing invoice documents, and reviewing payment plans for specific invoices. Support teams can view real-time financial insights and invoice charge breakdowns, which significantly reduces billing case volume.")