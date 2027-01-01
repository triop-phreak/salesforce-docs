---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fe18d19ba0147a0a816e2ab3f65e0fba917fb00654834c535591713aaeb6e08
title: IT Service MuleSoft for Flow Integration Metering
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_mulesoft_flow_metering.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_mulesoft_flow_metering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1802a87cca7f769615218aac4aa4c4030bdfcd6d0bd4d566c5d9ca9a253824b9
description: Determine whether an IT service flow integration consumes MuleSoft automation credits by checking the flow type and the applicable user’s unmetered usage license. All MuleSoft for flow connectors are eligible, so you don’t need to select connectors from an allowlist.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# IT Service MuleSoft for Flow Integration Metering

Determine whether an IT service flow integration consumes MuleSoft automation credits by checking the flow type and the applicable user’s unmetered usage license. All MuleSoft for flow connectors are eligible, so you don’t need to select connectors from an allowlist.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

For information about available connectors, see [MuleSoft for Flow Connectors](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_connectors.htm&type=5&language=en_US).

The table shows whose unmetered usage license is checked for each eligible flow type.

   
| Flow type | Execution Context | User Who Needs Unmetered Usage Permissions | Metering Type |
| --- | --- | --- | --- |
| Screen flow | User | User who runs the flow | Unmetered |
| Record-triggered flow | User | User who runs the flow | Unmetered |
| Autolaunched flow | User | User who runs the flow | Unmetered |
| On-demand flow | User | User who runs the flow | Unmetered |
| External system-triggered flow | User | User who activated the flow | Unmetered |

For a user-context flow, the user who runs it needs the applicable unmetered usage license. For an external system-triggered flow, no logged-in user runs the flow, so the user who activated it needs that license instead.

The license depends on the user’s product and role:

- A fulfiller who runs a fulfillment or approval flow needs Unmetered Base AI Usage for Service Desk.
- An employee who runs an intake flow needs Unmetered AI Usage for Employees.
- A user on the AI Agents for IT Teams license needs Unmetered Advanced AI Usage for Service Desk to keep eligible MuleSoft automation usage unmetered.

A flow execution that doesn’t meet the applicable license or execution-context conditions, or uses a flow type not listed here, can consume MuleSoft automation credits. Unmetered MuleSoft automation usage is separate from any flex credit unmetering that applies to AI agents for IT teams.