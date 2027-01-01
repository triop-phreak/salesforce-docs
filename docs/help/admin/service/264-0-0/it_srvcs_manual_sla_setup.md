---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a017587b4212f0bbe9ee9509deb967b8797b7c3f9d43095d828000be36808edf
title: Configure Your Own SLA Policies and Milestones for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_manual_sla_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_manual_sla_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a18993ad93f382aa5f962ea7e46750f8573c1507ae2ae2afb02378029d045d42
description: Configure highly customized business requirements by creating your own SLA (service level agreement) policies instead of using predefined SLA policies. Review the high-level steps to configure SLA policies and milestones for incidents, problems, change requests, and other objects in IT Services.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Configure Your Own SLA Policies and Milestones for IT Services

Configure highly customized business requirements by creating your own SLA (service level agreement) policies instead of using predefined SLA policies. Review the high-level steps to configure SLA policies and milestones for incidents, problems, change requests, and other objects in IT Services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

If you want to automatically apply the correct entitlements to your SLA policies, the auto-apply entitlement feature is only available with the simplified setup experience.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note Though the existing documentation talks about other Salesforce objects, such as cases, apply the same concepts to IT Service objects, such as incidents.

1. To provide your support team with a structured timeline for resolving incidents, problems, and change requests, [create an SLA policy](https://help.salesforce.com/s/articleView?id=service.sla_policy_create.htm&type=5&language=en_US).
    
    Each policy includes the logic to enforce the correct service level.
2. To define the required, time-dependent steps within your SLA policies, [create milestones and add them to an SLA policy](https://help.salesforce.com/s/articleView?id=service.sla_policy_adding_sla.htm&type=5&language=en_US).
    
    Milestones ensure support reps resolve records correctly and on time. An SLA policy can have up to 10 milestones.
3. To automate notifications and updates when a milestone is completed or violated, [create and add milestone actions to an SLA policy](https://help.salesforce.com/s/articleView?id=service.sla_milestone_actions.htm&type=5&language=en_US).
    
    Milestone actions are time-dependent workflow actions that occur at each step (milestone) in an SLA policy.
4. When you create a milestone type, you must choose its recurrence type.
    
    Milestone recurrence types determine how a milestone behaves when its criteria are met multiple times on a support record. See [Milestone Recurrence Types](https://help.salesforce.com/s/articleView?id=service.sla_milestone_sequential_recurrence.htm&type=5&language=en_US).
5. To reduce manual effort in applying SLA policies to incidents, problems, and change requests, configure auto apply entitlements so that the correct SLA policy is applied to an object.
    
    See [Automatically Apply Entitlements to Cases and More](https://help.salesforce.com/s/articleView?id=service.auto_mapping_entitlements.htm&type=5&language=en_US).
6. To give incidents reported by privileged employees, such as VIPs, faster response and resolution targets, assign an entitlement to those incidents by using a standard flow template.
    
    See [Prioritize Incidents for Employees with Privileges](https://help.salesforce.com/s/articleView?id=service.it_srvcs_create_emp_users.htm&release=264.0.0&type=5 "Use the standard flow templates to give incidents from privileged employees faster SLA targets and specialized routing. Each template checks whether the employee who reported the incident has a privilege that’s tagged VIP.").