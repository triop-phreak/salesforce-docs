---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b7b7907ad4b151062a8f8cebc1c3e10edab06cb3ad945af2fed2297cde7c000
title: AI Agent for Data Backup Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_superagent_databackupassistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_superagent_databackupassistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9df8bdce40a39f7093f91968e7ba2bb8544881af88a9c699b4b8375379232ce2
description: Data Backup Assistance is a conversational specialized AI agent that helps employees manage data protection and recovery operations. Use this agent to initiate backups as needed, configure virtual machine backup schedules, run synchronization tasks, and resolve data integrity issues. This agent ensures data availability and supports business continuity.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# AI Agent for Data Backup Management

Data Backup Assistance is a conversational specialized AI agent that helps employees manage data protection and recovery operations. Use this agent to initiate backups as needed, configure virtual machine backup schedules, run synchronization tasks, and resolve data integrity issues. This agent ensures data availability and supports business continuity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Service Catalog Items

This specialized agent automatically uses these SCI templates to fulfill your request. You can configure additional service catalog item templates to support similar applications and request types.

- [Request Virtual Machine Backup Provisioning](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_vm_bkup_prvsn.htm&type=5&language=en_US)
- [Request Data Backup](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_app_sftwre_data_bckup.htm&type=5&language=en_US)
- [Request Data Backup Synchronization](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_data_bkup_sync.htm&type=5&language=en_US)

## Agent Actions

These actions run automatically during your conversation with the specialized agent.

- [Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_answrplcyquestion.htm&type=5&language=en_US)
- [Get Eligible Service Catalog Items](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getelgblesrvcecatalogitems.htm&type=5&language=en_US)
- [Execute Service Catalog Item Flow](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_executeservicecatalogitemflow.htm&type=5&language=en_US)
- [Get Product Launch Card](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getproductlaunchcard.htm&type=5&language=en_US)
- [Create Incident For Employee](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_createincidentforemployee.htm&type=5&language=en_US)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

Configuring automated backups for a virtual machine

Scenario: Michael wants to set up daily automated backups for his team's database server VM.

- Michael: I need to configure daily backups for our database server VM-DB-PROD-01. Can you set that up?
- AI Agent: I can configure those automated backups. To confirm before I proceed, what time should the backup run, and how many days of retention do you need?
- Michael: Run it at 2:00 AM daily, and keep 30 days of backups.
- AI Agent: Automated daily backups have been configured for VM-DB-PROD-01 to run at 2:00 AM with 30-day retention. The first backup will run tonight, and you'll receive email notifications for each successful backup. You can view backup status in your VM management dashboard.