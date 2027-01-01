---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 440b5d36d64ea2f709155fff814477df5f3209ad9e50713c93e49c543d484ad7
title: Service Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_it_srvcs_service_mgmt_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_service_mgmt_parent.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fef4f353313637b9a81bbbf79305cb708afbca1513e9457ab0b4f60236ebe757
description: Standardize structured change approvals through Change Advisory Boards (CAB). Connect email conversations directly to incidents with advanced threading and increase service governance and operational consistency with flexible field mappings. Create incidents on behalf of others and get additional fields for reporting. Access more service catalog request templates and new external connectors for IT and business operations.
products:
  - Cross Cloud
release: "262"
---
# Service Management

Standardize structured change approvals through Change Advisory Boards (CAB). Connect email conversations directly to incidents with advanced threading and increase service governance and operational consistency with flexible field mappings. Create incidents on behalf of others and get additional fields for reporting. Access more service catalog request templates and new external connectors for IT and business operations.

- **[Streamline Change Approvals with Change Advisory Boards](https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_manage_change_approvals_with_cab.htm&release=262.0.0&type=5)**  
    Standardize change reviews and approvals by organizing requests with Change Advisory Boards (CAB). Automate change request approvals through structured CAB processes such as scheduling and conducting formal reviews and integrating meetings directly with the IT Service Calendar. Use existing notification channels to keep stakeholders informed.
- **[Calculate IT Change Request Risk Scores Consistently](https://help.salesforce.com/s/articleView?id=release-notes.rn_it_service_change_risk_calculation_enhanced.htm&release=262.0.0&type=5)**  
    Change risk scores are now calculated consistently whether users complete the risk assessment questionnaire or the system automatically recalculates risk when change attributes are updated. Questionnaire responses are saved for historical tracking and audit trails.
- **[Manage More IT and Business Operations with Service Catalog Templates](https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_manage_more_it_and_business_ops_with_service_catalog_templates.htm&release=262.0.0&type=5)**  
    Extend your service catalog with request templates and fulfillment flows for IT and business operations. Use request templates for access management, infrastructure provisioning, security, and workplace services. Templates include approval and fulfillment workflows where applicable. Standardized templates for key service areas help you accelerate catalog adoption, reduce setup effort, and make sure that requests follow governed workflows.
- **[Connect Email Conversations to Incidents with Advanced Threading](https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_inc_mgmt_connect_email_conv_to_inc.htm&release=262.0.0&type=5)**  
    Avoid duplicate incidents and fragmented conversations by automatically linking email replies to the original record. The system securely identifies the incident using a unique ID in the email subject, body, or metadata to maintain accurate threading. All conversations remain connected within the email chain and are also available on the incident record feed. With a unified view of the complete conversation, both service reps and employees have the full context needed to respond quickly.
- **[Configure Field Behavior for More Efficient Record Creation](https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_inc_mgmt_config_field_behavior_for_rec_creation.htm&release=262.0.0&type=5)**  
    Control how fields populate and display when creating related records for Incident-to-Problem, Incident-to-Change, Problem-to-Change, and Change-to-Problem relationships. Map both standard and custom fields to autofill data, or specify additional fields for manual input during the creation process. Required fields continue to display even if mappings are removed, ensuring data integrity.
- **[Create Incidents for Others Without Leaving Your Workflow](https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_inc_mgmt_create_inc_for_others.htm&release=262.0.0&type=5)**  
    Create incidents on behalf of others directly from Slack, Microsoft Teams, the employee portal, or the console. Incidents capture both the user who creates the record and the user affected by the issue, so teams can log tickets accurately without switching systems. Triage issues faster, establish clear ownership, and improve resolution efficiency by capturing details at the point of discovery.
- **[Improve Reporting Accuracy with Automatically Captured Change and Incident Data](https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_imp_report_accuracy_with_auto_captured_change_closure_and_inc_res.htm&release=262.0.0&type=5)**  
    When you close a change request, the Closed Date is automatically set. This helps reduce inconsistencies in closure and resolution data that impact KPI calculations and reporting. For incidents, the Resolved By field is populated on resolution and cleared if the incident is reopened, while resolution notes are retained for context.
- **[Automate Service Catalog Workflows with New External Connectors](https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_automate_service_catalog_workflows_with_new_ext_conn.htm&release=262.0.0&type=5)**  
    Extend service catalog automation with new external connectors across identity, collaboration, DevOps, IT operations, and infrastructure systems. Use templates and API-driven actions to improve end-to-end automation coverage across your systems.