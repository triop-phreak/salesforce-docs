---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 571c35ef5ecad14b4c84c4e7374433d63ee39fed20db1ce9be0da61320cd0365
title: How Proactive Customer Operations Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_pco_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_pco_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ad267ec367b83345d426a59ef397c77f807f71d2e4dabbcff6e462ea7cef464
description: Proactive Customer Operations connects customer service and IT service when customers report a disruption or IT identifies one first. Relate reported cases to the underlying incident, identify other impacted customers, and send updates without waiting for them to contact support. Use the same customer impact and communication workflow for planned changes.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# How Proactive Customer Operations Works

Proactive Customer Operations connects customer service and IT service when customers report a disruption or IT identifies one first. Relate reported cases to the underlying incident, identify other impacted customers, and send updates without waiting for them to contact support. Use the same customer impact and communication workflow for planned changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Unlimited</strong> Editions with Service Cloud and IT Service.</td></tr></tbody></table>

Proactive Customer Operations supports reactive and proactive workflows. In both workflows, the IT team manages the underlying incident, while customer service reps manage customer cases and interactions. The workflows differ in whether a customer reports the disruption first or the IT team identifies the disruption before customers contact support.

## When Customers Report a Service Disruption

In the reactive workflow, a customer reports a service disruption and a customer service rep creates a case. The case identifies the customer's account and contact and, when available, the affected asset.

The Service Assistant analyzes the case and recommends up to three active incidents, ranked by relevance. The service rep reviews the recommendations and decides whether to relate the case to one of them. If none of the recommended incidents is correct, the rep creates an incident from the case or relates the case to an active incident manually.

Multiple customers can report the same underlying issue. Relating their cases to one incident gives the IT team a linked-case count and a consolidated view of the accounts and contacts that reported the disruption. Customer service reps can review the incident's status, service-level agreement (SLA), and summary from each case.

To relate cases using AI-based incident recommendations, see [Relate a Case to an Incident with the Service Assistant](https://help.salesforce.com/s/articleView?id=service.it_srvcs_pco_relate_case_ai.htm&release=264.0.0&type=5 "When a case might stem from a known IT incident, review up to three AI-based incident recommendations from the Service Assistant and relate the case to the correct incident. The Service Assistant shows each recommended incident's criticality, status, service-level agreement (SLA), and owner so you can confirm the relationship."). To create an incident from a case or select an incident manually, see [Relate a Case to an Incident Manually](https://help.salesforce.com/s/articleView?id=service.it_srvcs_pco_relate_case_manual.htm&release=264.0.0&type=5 "Relate cases that report the same disruption to one incident so customer service and IT teams can work from shared incident information. From the Related Incidents component on a case, create a new incident or add an existing one. Field mapping prefills incident fields when you create an incident from the case.").

## Identify and Notify Impacted Customers Proactively

In the proactive workflow, the IT team identifies a service disruption before customers contact support, or plans a change that affects service availability. An IT fulfiller associates the affected configuration items with the incident or change request. Salesforce uses Configuration Management Database (CMDB) relationships to identify the impacted assets and the accounts and contacts that own them.

Impact analysis also identifies customers who haven't opened cases, extending the customer impact beyond the accounts and contacts found through linked cases. The impacted account count helps the IT team understand the scope of the disruption and prioritize its response.

After impact analysis identifies the impacted contacts, an IT fulfiller with required access sends a broadcast communication by email to inform customers about the disruption or planned change. Proactive updates help customers understand that the issue is known and reduce the need to open cases. If customers still report the disruption, customer service reps relate their cases to the existing incident.

To review the customer impact of an incident, see [View Customers Impacted by an Incident or Change Request](https://help.salesforce.com/s/articleView?id=service.it_srvcs_pco_view_impacted.htm&release=264.0.0&type=5 "Review the accounts, contacts, and assets affected by an incident or change request so you can understand the scope and prioritize your response."). To notify impacted customers, see [Notify Impacted Customers with a Broadcast Communication](https://help.salesforce.com/s/articleView?id=service.it_srvcs_pco_broadcast.htm&release=264.0.0&type=5 "When an incident or change request has impacted accounts and contacts, notify those customers with a broadcast communication so they can receive updates without contacting support.").

## Example: A Shared Infrastructure Disruption

A managed infrastructure provider operates a regional gateway that supports assets owned by several business customers. In a customer-reported scenario, one customer opens a case about a connectivity issue. A customer service rep relates the case to the gateway incident. When other customers report the same issue, customer service reps relate their cases to that incident too.

In an IT-identified scenario, the IT team creates the gateway incident before customers report the disruption. CMDB relationships identify impacted accounts, contacts, and assets, including customers that haven't opened cases. An IT fulfiller with required access sends those customers a broadcast communication while the IT team works to restore service.