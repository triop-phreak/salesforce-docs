---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 944938d99c81bc76f1c29924624e6761779ea195e0be404a448e541d1dcafbed
title: Work with SLA Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sla_policy_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sla_policy_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94aef0b2e797166411fed5aa38a001c608cd8f15712878f96d487238dc37831d
description: SLA policies help you provide a consistent level of support to your customers. Learn how SLA policies work and how to update them.
products:
  - Service Cloud
release: "264"
---
# Work with SLA Policies

SLA policies help you provide a consistent level of support to your customers. Learn how SLA policies work and how to update them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

You can create up to 1,000 SLA policies total, with up to 10 milestones per policy. If your org was created before Summer ’13, its maximum SLA policy can be lower. Contact Salesforce to increase it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note If you’re using SLA policy, manage customers’ work orders and cases on separate entitlements. This is because an SLA policy only runs on records that match its type. For example, when a Case SLA policy is applied to an entitlement, the process only runs on cases associated with the entitlement. If a work order is also associated with the entitlement, the process won’t run on the work order.

To view or cancel active SLA policies, from Setup, enter SLA Policies in the Quick Find box, then select **SLA Policies**. You can also use the SLA policy queue to view or cancel active SLA policy actions. (SLA policy monitoring isn’t available in Professional Edition orgs.)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important All users, even those without the “View Setup and Configuration” user permission, can view SLA Policies via the API.

- **[How a Record Moves Through an SLA Policy](https://help.salesforce.com/s/articleView?id=service.sla_policy_cases.htm&release=264.0.0&type=5)**  
    When an SLA policy is applied to an entitlement, the SLA policy runs on all support records linked to the entitlement. Learn how support records like cases and work orders move through an SLA policy.
- **[How Business Hours Work in SLA Management](https://help.salesforce.com/s/articleView?id=service.sla_policy_business_hours.htm&release=264.0.0&type=5)**  
    When a support record is linked to an entitlement, the record, its milestones, its SLA policy, and the entitlement itself can each use different business hours. Learn how Salesforce approaches business hours in these situations.
- **[Updating an SLA Policy](https://help.salesforce.com/s/articleView?id=service.sla_versioning_overview.htm&release=264.0.0&type=5)**  
    Entitlement versioning lets you create multiple versions of an SLA policy, even if it’s assigned to active entitlements and support records.
- **[Create a Version of an SLA Policy](https://help.salesforce.com/s/articleView?id=service.sla_creating_new_version.htm&release=264.0.0&type=5)**  
    Entitlement versioning lets you create multiple versions of an SLA policy, even if it’s assigned to active entitlements and support records. You can use multiple versions of an SLA policy at the same time in your Salesforce org.
- **[Set Up Agentforce SLA Summaries](https://help.salesforce.com/s/articleView?id=service.sla_agentforce_sla_summary.htm&release=264.0.0&type=5)**  
    Agentforce SLA Summary gives you complete visibility into SLA performance. Track SLA breaches and trends, milestone performance, service reps’ workload and efficiency, and potential risk indicators. This feature helps you monitor average response and resolution times against SLA targets and quickly identify records at risk of missing an SLA.
- **[Set Up Predictive Risk Scoring for Cases](https://help.salesforce.com/s/articleView?id=service.sla_predictive_risk_scoring_for_cases.htm&release=264.0.0&type=5)**  
    Minimize SLA breaches by using machine learning to predict which cases are likely to breach their SLAs. View real-time risk scores and key contributing factors directly on the case record to take action before a violation occurs. The SLA Breach Prediction feature uses machine learning to analyze case data, such as priority, status, and history to forecast the likelihood of a case missing its SLA deadline. It provides a real-time risk score and identifies the top three factors influencing that score, allowing teams to proactively manage cases.