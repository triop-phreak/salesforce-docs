---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b4e92f654420b69644846e0c1cc5114bc2c2f6612399aa8e39ced6c6cf0ec5f
title: IT Compliance Issue Lifecycle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmpl_issue_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmpl_issue_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a099579b5eda13e32828566460dcec0737fca508dae754ff332ce96870a1e43
description: Follow how a compliance issue moves from discovery to closure, showing how issue owners, resolvers, and SLA enforcement work together to track and remediate compliance gaps.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# IT Compliance Issue Lifecycle

Follow how a compliance issue moves from discovery to closure, showing how issue owners, resolvers, and SLA enforcement work together to track and remediate compliance gaps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## The End-to-End Workflow: A Security Audit Example

Follow the lifecycle of a compliance issue to see how status transitions, SLA enforcement, and role-based ownership work together.

## Discovery and Logging

A quarterly audit reveals that production servers are using an outdated encryption protocol that violates PCI-DSS requirements. The security analyst creates a Compliance Issue with High severity, assigns an issue owner, and attaches the audit report. The SLA timer starts as soon as the issue is created with the defined severity.

## Planning and Assignment

The issue owner assigns a resolver and creates an action plan with remediation tasks, such as updating server configurations and running validation scans. When work begins, the resolver updates the issue status to Remediation in Progress. For high-severity issues, the resolver typically has 7 days to complete remediation.

## Execution and Documentation

The resolver works through each task, updating configurations and uploading supporting files such as configuration files and scan results. When all tasks are complete, the resolver moves the issue to Review status, signaling that remediation is ready for validation.

## Validation and Closure

The issue owner reviews the completed tasks and supporting files. If the fix meets compliance requirements, the owner sets the status to Closed. If the supporting files are incomplete, the owner moves the issue back to Remediation in Progress with a comment explaining what additional work is needed.

## SLA Enforcement and Escalation

The SLA policy tracks time spent in each milestone. If the issue approaches its resolution deadline, milestone actions trigger based on your configuration—for example, an email is sent or a task is created. This ensures at-risk issues receive attention before they breach.

## Audit Trail and Reporting

A closed Compliance Issue retains its full action plan, supporting files, and status history. This creates a complete audit trail showing what was found, who fixed it, what supporting files prove the fix, and when the issue was closed. This traceable workflow satisfies regulatory requirements and simplifies compliance reporting.