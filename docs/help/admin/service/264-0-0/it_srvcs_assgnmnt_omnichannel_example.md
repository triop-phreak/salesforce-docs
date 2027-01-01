---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8588021fd820143debfa09cad0f84ed1d336d87d60a991bd2ff3550a3b26ca06
title: Automate IT Work Assignment with Assignment Rules and Omnichannel Routing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_assgnmnt_omnichannel_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_assgnmnt_omnichannel_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fb866989c003543978e92e86b4cb4bec9e2dc05810265b14b4fab01ea509a84
description: Know how a new incident for an IT issue is routed to the right support agent by using a combination of assignment rules and omnichannel routing.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Automate IT Work Assignment with Assignment Rules and Omnichannel Routing

Know how a new incident for an IT issue is routed to the right support agent by using a combination of assignment rules and omnichannel routing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Scenario

Jane, an employee at Cumulus Bank, submits a new incident report about a VPN connection issue through the Agentforce Employee portal. This incident needs to be routed to a support rep on the Network Support team who is available and has the necessary skills to resolve the issue.

## Workflow

- Record Creation: Jane creates a new incident record in the Agentforce Employee portal.
- Assignment Rule Triggered: As soon as the record is created, the assignment rule is triggered.
- Rule Evaluation: The assignment rule checks the incident's attributes. It finds a match based on the category being Network and the subcategory being VPN.
- Assignment to Queue: The assignment rule automatically routes the incident to the Network Support queue.
- Omnichannel Routing: Omnichannel takes over the routing process and assigns the incident to the most qualified and available support rep who is best-fit for the work item. To make an intelligent assignment, Salesforce automatically evaluates the waiting work items in the queue against several factors:
    - Availability: Salesforce checks which support reps are online and available to accept new work.
    - Capacity: Salesforce considers the support rep's current workload to ensure they aren't overloaded.
    - Skills-Based Routing: The incident's attributes are matched with the skills of the support reps to ensure the work is assigned to the rep with the right expertise.
    - Best-Fit Selection: Among the qualified agents, Omnichannel uses the defined routing model (such as Most Available or Least Active) to pick the final assignee. In this case, even though both Jake and John are qualified, the Least Active routing model assigns the incident to John because he has a lower current workload.
- Work Assigned: John gets the request in his Omnichannel utility bar. He accepts it and begins working on the issue.
- Assign with Einstein: If he thinks he has been wrongly assigned the issue, he can also use Assign with Einstein to assign the record to someone else. Einstein uses incident details and other insights from other incidents to route issues to the most suitable fulfiller.

![Incoming work item in Omni-Channl inbox](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/it_service/images/it_srvcs_assgnment_omnichannel_example.png)