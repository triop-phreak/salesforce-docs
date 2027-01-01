---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32ce5399416f91cab52e6af17b2f60ecfd5366240750f037e4f90f38349f9c48
title: Policy Management in IT Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmpl_policy_mgmt_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmpl_policy_mgmt_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0198768d785eca66aff9587b8d2373b543c393375f7492f2a0f26a08479d05fc
description: Know how an IT Compliance admin turns a NIST regulation into an enforced Acceptable Use Policy by using AI-assisted authoring, Microsoft 365 collaboration, and policy communication campaigns.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Policy Management in IT Compliance

Know how an IT Compliance admin turns a NIST regulation into an enforced Acceptable Use Policy by using AI-assisted authoring, Microsoft 365 collaboration, and policy communication campaigns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Policy Records

To manage policies effectively, review the policy records involved in the lifecycle.

 
| Record Type | Description |
| --- | --- |
| Compliance Policy | The overarching container for a set of rules (for example, an Acceptable Use Policy). |
| Compliance Policy Version | A specific iteration of a policy. Versions provide an audit trail of which rules were active at a specific time. |
| Compliance Policy Clause | A specific rule or provision within a policy (for example, Remote Device VPN Requirement). |
| Compliance Policy Clause Version | The version-controlled text of a specific rule. |
| Compliance Policy Communication | A campaign record that tracks the distribution of a policy version to a defined audience. |
| Compliance Policy Communication Recipient | A record linking a specific user to a communication campaign. |
| Compliance Policy Communication Response | The individual response record capturing a user's digital signature and timestamp. |

## The End-to-End Workflow: A Remote Work Example

Follow the lifecycle of an Acceptable Use Policy to see how these features interact.

## Ingestion and Traceability

The workflow begins when an admin identifies an external requirement and uploads a regulatory framework, such as the NIST Cybersecurity Framework. Using AI, the system parses the document into structured regulation clauses, such as Remote Device Access Requirements and Prohibited Use, so that every internal rule is linked to the requirement it satisfies.

## AI-Assisted Policy Authoring

Instead of drafting from scratch, managers use smart policy authoring. By selecting the ingested NIST regulation, generative AI drafts formal internal clauses tailored to your specific IT environment, such as a Remote Device VPN Requirement clause.

## Collaboration via Microsoft 365

For complex policies, managers can choose to move their work from Salesforce into the familiar Microsoft Word environment. This option lets managers work in a familiar environment without losing Salesforce features. Core Salesforce authoring capabilities, such as generative AI for clause generation and refinement, are available directly in Word.

Once in Word, multiple stakeholders can collaborate simultaneously using familiar commenting and track-changes features. For example, a legal reviewer adds a Remote Device VPN Requirement clause about using VPNs for remote devices in Word. To eliminate duplicate effort, any new text highlighted and marked as a clause is automatically created as a record in Salesforce. All updates sync bidirectionally, and built-in conflict resolution ensures that your document stays in sync with your Salesforce records.

## Publication and Enforcement

The platform enforces strict versioning. You must transition all associated clause versions to Published or Active before the parent policy can be moved to those states. This ensures no policy is activated with unfinished language.

## Distribution and Acknowledgment

Managers launch a communication campaign to a target audience, which triggers automated notifications in the Employee Service Portal. Employees can review and acknowledge the policy in the Policy Hub to create an immutable digital signature for the audit trail.

## Control and Risk Mapping

Each published clause is associated with the technical controls that enforce it and the specific risks it mitigates. For example, the Remote Device VPN Requirement clause is linked to a preventative VPN-enforcement control on managed devices, as well as to the data-leak risk that the control reduces . These associations allow auditors to trace any signed employee acknowledgment back through the policy clause to the active technical control proving enforcement and the risk being managed .

## Auditability

This structured workflow creates a traceable map of interconnected records. If an auditor asks for proof of enforcement, your organization can show a complete chain of evidence:

- The original external regulation (such as NIST or GDPR)
- The internal policy clause that satisfies the requirement
- The employee's digital signature and timestamp
- The technical control that demonstrates enforcement