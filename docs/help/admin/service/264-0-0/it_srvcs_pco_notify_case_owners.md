---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2315d53b693a4a2d19ad6e928d6bb2b621fbd7b1eb1bd970d34f91a03de76306
title: Notify Case Owners About an Incident
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_pco_notify_case_owners.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_pco_notify_case_owners.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab904eb7e3ac04008d9c4affe7f62dfaa0af84707a423e32b5dac72706610438
description: As an IT rep, send incident progress and resolution updates to the users and queues that own related customer cases. Notify case owners together by email or in-app communication in the Salesforce Console app so customer service teams have current information when responding to customers.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Notify Case Owners About an Incident

As an IT rep, send incident progress and resolution updates to the users and queues that own related customer cases. Notify case owners together by email or in-app communication in the Salesforce Console app so customer service teams have current information when responding to customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Unlimited</strong> Editions with Service Cloud and IT Service.</td></tr></tbody></table>

For Proactive Customer Operations, the **Case Owners** recipient option is available only for email and in-app broadcasts from an incident. The option includes the users and queues that own related cases. The count shows distinct owners rather than the number of cases related to an incident.

Relate the relevant cases to the incident before sending a broadcast to case owners. To associate cases from the incident record, see the [Associate Cases with Incidents](https://help.salesforce.com/s/articleView?id=service.it_srvcs_inc_manage_inc.htm&release=264.0.0&type=5 "Create and manage incident records reported by employees or the incident records created from emails, voice, and chat conversations. Track, investigate, and resolve issues, and link incidents to related records, such as problems and change requests.") section. You can also relate a case to an incident from the **Related Incidents** component on the case record. For steps, see [Relate a Case to an Incident Manually](https://help.salesforce.com/s/articleView?id=service.it_srvcs_pco_relate_case_manual.htm&release=264.0.0&type=5 "Relate cases that report the same disruption to one incident so customer service and IT teams can work from shared incident information. From the Related Incidents component on a case, create a new incident or add an existing one. Field mapping prefills incident fields when you create an incident from the case.").

For the steps to select recipients, compose the update, and send it, see [Send a Broadcast Communication from an Incident or Change Request](https://help.salesforce.com/s/articleView?id=service.it_srvcs_broadcast_comms_send.htm&release=264.0.0&type=5 "Send a broadcast communication directly from an incident or change request. Choose the channels to send on, add a message for each one, and send them together in a single broadcast."). To set up the feature and enable channels, see [Broadcast Communications for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_broadcast_comms.htm&release=264.0.0&type=5 "Keep customers and internal teams informed during major incidents and planned changes. From an incident or change request, send one broadcast across email, in-app, Slack, and Microsoft Teams, draft it with AI, and track updates on the Communications tab.").