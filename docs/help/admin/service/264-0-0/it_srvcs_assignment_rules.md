---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fb8dbaf7a779aaf0b5dabe73ac3a1a8b048c1918f8838498d7a26a274fff6db
title: Assignment Rules for IT Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_assignment_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_assignment_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9d5f0daa5c9e044db01bb644ad125629c6bad974eee0d306f9094c841a93432
description: Use Assignment Rules to automatically route incidents, problems, change requests, releases, and service requests, to the right user or queue, reducing manual assignment. With rule-based assignment, use attributes from a record to evaluate against the predefined criteria and route the incoming request to a user or a queue.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Assignment Rules for IT Service

Use Assignment Rules to automatically route incidents, problems, change requests, releases, and service requests, to the right user or queue, reducing manual assignment. With rule-based assignment, use attributes from a record to evaluate against the predefined criteria and route the incoming request to a user or a queue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

Assignment Rules for IT Service can streamline your IT service operations in the following ways:

- Improved Efficiency: Automate the assignment process to reduce the time and effort spent on manually routing requests so your IT teams can focus on resolution.
- Enhanced User Satisfaction: Faster assignment to the correct resource leads to quicker response and resolution times, which improves the overall user experience.
- Predefined Assignment Rules: Start with predefined assignment rules to quickly route records to the right user or queue, and then refine the criteria to match your organization's needs.
- Simplified Setup: Deploy assignment rules for your company quickly using the guided setup flow. Use the intuitive rule builder to create and test assignment rules.

- **[How Assignment Rules Work for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_assignment_rules_explainer.htm&release=264.0.0&type=5)**  
    Assignment rules use a record’s attributes for defining the criteria for distribution. You can configure a rule to assign the record to a user or a queue.
- **[Set Up Assignment Rules for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_setup_assignment_rules.htm&release=264.0.0&type=5)**  
    Use the simplified setup flow to enable Assignment Rules for your organization. This process also enables and configures Context Service and Decision Table access which are required for assignment rules to function.
- **[Create Assignment Rules for IT Services from Templates](https://help.salesforce.com/s/articleView?id=service.it_srvcs_create_assignment_rules_template.htm&release=264.0.0&type=5)**  
    Create the assignment rules for incidents, problems, change requests, and service requests using the available templates. Configure the criteria for assigning the record and make the assignment rule the default rule for the object type for efficient IT service delivery.
- **[Create Custom Assignment Rules for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_create_assignment_rules.htm&release=264.0.0&type=5)**  
    Create the assignment rules for incidents, problems, change requests, releases, and service requests. Configure the criteria for assigning the record and make the assignment rule the default rule for the object type for efficient IT service delivery.
- **[Set a Default Assignment Rule for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_set_a_default_assignment_rule_for_it_services.htm&release=264.0.0&type=5)**  
    Set a default assignment rule for an object so matching records are routed using the selected assignment rule. You can create multiple assignment rules for an object, but only one assignment rule can be active at a time for an object.