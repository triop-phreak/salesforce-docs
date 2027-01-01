---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21e80138981f46f8c6f6c13136f20dfc040534da2ed03b7f2b6b773bfd83009f
title: IT Service AI Actions Metering
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_it_srvc_metering.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_it_srvc_metering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 789a917fa4b98f20fe5fcfc30ebaa4106f5f1757af5dafd1c70d68bb30df89c1
description: IT Service AI actions consume credits based on assigned permissions, execution context, and action type. Eligible actions running in a user context are unmetered through assigned permission set licenses. Actions running in a system context, including proactive assistant actions, are non-billable and automatically excluded from metering.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# IT Service AI Actions Metering

IT Service AI actions consume credits based on assigned permissions, execution context, and action type. Eligible actions running in a user context are unmetered through assigned permission set licenses. Actions running in a system context, including proactive assistant actions, are non-billable and automatically excluded from metering.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This table describes how IT Service usage is metered.

   
| IT Service Usage | Execution Context | Required permission | Metering Type |
| --- | --- | --- | --- |
| Eligible out-of-the-box IT Service actions for AI Agent for Employees. See [IT Service agent actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&type=5&language=en_US). | User | The user has the Unmetered AI Usage for Employees permissions. | Unmetered |
| Eligible action cloned from an out-of-the-box IT Service actions for AI Agent for Employees | User | The user has the Unmetered AI Usage for Employees permissions. | Unmetered |
| Eligible out-of-the-box IT Service actions for IT Service Desk | User | The user has the Unmetered Base AI Usage for Service Desk permissions. | Unmetered |
| Eligible actions include knowledge article creation, problem creation from incident, and change creation from incident or problem are cloned from out-of-the-box actions for IT Service Desk | User | The user has the Unmetered Base AI Usage for Service Desk permissions. | Unmetered |
| Eligible IT Service actions or AI features include incident creation from chat or voice, incident creation from email, proactive assistant incident, proactive assistant problem, sourcing proactive assistance, proactive assistance (summarize risk), proactive assistance (summarize risk evaluation), and manage risk lifecycle | System | The action or feature is included with IT Service. | Non-Billable |
| New custom action | User | The action wasn’t cloned from an out-of-the-box IT Service action. | Metered |
| Out-of-the-box action covered by the global unmetering license for Agentforce for Service or IT Service | User | The user has the global unmetering permission set license used by Agentforce for Service. | Unmetered |

## Unmetered User-Context Actions

An IT Service action that runs in a user context is unmetered when all these conditions are met:

- The user has an eligible IT Service product.
- The user has the unmetered usage permissions assigned to them.
- The action is an out-of-the-box IT service action or a cloned version of one.

For example, eligible users can perform these activities with out-of-the-box IT service actions without consuming AI credits:

- Ask questions using the Answer Questions with Knowledge standard action.
- Create, summarize, comment on, or reopen a ticket.
- Create a service catalog request.
- Run an action cloned from an out-of-the-box IT service action.

## Unmetered System-Context Processing

Eligible IT service actions and AI features initiated by platform events or background processes are unmetered. Because a logged-in user doesn’t initiate these activities, the system doesn’t evaluate an individual user’s eligibility or permissions.

Unmetered system-context processing includes:

- Incident creation from email
- Einstein-based assignment for incidents and problems
- Proactive assistants for incidents and problems
- Sourcing proactive agent

## Metering in Hybrid Orgs and Other Usage

In a dedicated IT service org or a hybrid org, IT service unmetering applies only to eligible IT service actions. Actions supplied by other products, such as Sales Cloud or Service Cloud, follow those products’ metering rules.

An unmetered IT service action doesn’t necessarily make related services unmetered. For example, Data Cloud ingestion, processing, and queries can consume credits unless a separate Data Cloud entitlement covers that usage.