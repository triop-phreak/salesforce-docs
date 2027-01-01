---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57f3b4f1a733435b006afa235f5c9d5840585db31560d4e8b95fceaeb9b40ff9
title: Proactive Customer Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_proactive_srvc_ops.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_proactive_srvc_ops.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b66d46a43634a4832ef389b95152407a34bb01343798f00f1ff9aac2b5d133e2
description: When a service disruption affects customers, one underlying issue can generate many cases, and customer service reps and IT fulfillers work them in separate records. Connect those cases to the incident that's causing them, and give both teams the same view of the disruption and its impact. Teams troubleshoot the root cause once, and one broadcast keeps every affected customer informed about disruptions and planned changes.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Proactive Customer Operations

When a service disruption affects customers, one underlying issue can generate many cases, and customer service reps and IT fulfillers work them in separate records. Connect those cases to the incident that's causing them, and give both teams the same view of the disruption and its impact. Teams troubleshoot the root cause once, and one broadcast keeps every affected customer informed about disruptions and planned changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Unlimited</strong> Editions with Service Cloud and IT Service.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_important.png)

Important With Service Cloud alone, you can use some Proactive Customer Operations features through Customer Service Incident Management. To use all Proactive Customer Operations features, your org needs both Service Cloud and IT Service.

With Proactive Customer Operations, customer service and IT teams can handle service disruptions in two ways. A reactive response starts with the customer. Several customers can report the same disruption, and service reps relate each case to the incident that's causing it. A proactive response starts with IT, when the team finds a disruption or plans a change that affects service availability. IT fulfillers review the affected customers and notify them before those customers contact support.

Proactive Customer Operations supports customer service and IT teams in these ways:

- **Coordinated incident response:** Relate customer cases to the incident causing a service disruption, either manually or by accepting an AI-based incident recommendation from the Service Assistant. Related cases appear on the incident so IT teams and service reps can work with shared incident and case information.
- **Customer impact visibility:** Identify the accounts, contacts, and assets that an incident or planned change request impacts, based on affected configuration items (CIs) and Configuration Management Database (CMDB) relationships, or on the cases related to an incident. Impacted-customer and linked-case counts help teams understand the scope of the disruption and prioritize their response.
- **Proactive customer communication:** Send broadcast communications to impacted customers about service disruptions and planned changes. Customers can receive updates without contacting support for information or opening another case.

- **[Permission Sets for Proactive Customer Operations](https://help.salesforce.com/s/articleView?id=service.it_srvcs_pco_prmsn_licenses.htm&release=264.0.0&type=5)**  
    Assign permission sets based on what each role does. Customer service reps relate cases to incidents, and IT fulfillers review the affected accounts and contacts, update affected configuration items, and notify customers.
- **[Prerequisites for Proactive Customer Operations](https://help.salesforce.com/s/articleView?id=service.it_srvcs_pco_prerequisites.htm&release=264.0.0&type=5)**  
    Before you turn on Proactive Customer Operations in Salesforce Go, set up Incident Management for IT Services. Set up your Configuration Management Database (CMDB), Data Cloud, Agentforce, and Broadcast Communications only for the capabilities that use them.
- **[Set Up Proactive Customer Operations Features](https://help.salesforce.com/s/articleView?id=service.it_srvcs_pco_setup_parent.htm&release=264.0.0&type=5)**  
    Set up Proactive Customer Operations so customer service and IT teams can work service disruptions together. Turn on the feature and set up AI-based incident recommendations with the Service Assistant, then add the components that reps and fulfillers use on the case and incident pages.
- **[Work with Proactive Customer Operations](https://help.salesforce.com/s/articleView?id=service.it_srvcs_pco_work_with_parent.htm&release=264.0.0&type=5)**  
    Relate customer cases to the incident that's causing them, and review the accounts, contacts, and assets that an incident or planned change affects. Send broadcast communications to impacted customers and, for incidents, to the owners of related cases to keep them informed.