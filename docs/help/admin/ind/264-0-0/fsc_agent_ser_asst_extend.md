---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f561003e78a0f30db7cdc4582555c5932559147d447739147562f5f887cab1a
title: Extend the Banking Service Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_asst_extend.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_extend.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62d38fd8de1a76e63f3ff7f1b58ca1907ddb89f5aa15f4e063be27504ec6e4b0
description: Agentforce Banking Service Assistance templates include prebuilt subagents and Integration Procedure (IP) based agent actions. You can easily extend the templates to meet your specific business needs without the need for additional development. Customize topic configurations, add validation logic, or create new actions or subagents to match your requirements.
products:
  - Financial Services
release: "264"
---
# Extend the Banking Service Assistance

Agentforce Banking Service Assistance templates include prebuilt subagents and Integration Procedure (IP) based agent actions. You can easily extend the templates to meet your specific business needs without the need for additional development. Customize topic configurations, add validation logic, or create new actions or subagents to match your requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

[Configure your agent](https://help.salesforce.com/s/articleView?id=ai.agent_parent_configure.htm&language=en_US) to modify existing configurations or create new conversational flows on your own. For example, in the Checkbook Order subagent, you can add an action to collect the required shipping delivery date from customers. You can also reuse out-of-the-box actions, such as Get Financial Accounts for an Account, Get Financial Account Transactions, and Get Card Details for an Account in your own custom subagents.

- **[Modify Topic\_Config Integration Procedure](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_cnfg_ip.htm&release=264.0.0&type=5)**  
    The Get Topic Config agent action retrieves the prebuilt data configuration for a specific subagent. The agent action uses the Topic\_Config Integration Procedure (IP) which provides the subagent's data configuration as a customizable JSON output. However, the output response JSON configuration differs for both Financial Services Standard objects and Financial Services Cloud Managed Package objects in the integration procedure.
- **[Modify an Agent Action Integration Procedure](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_action_ip.htm&release=264.0.0&type=5)**  
    You can customize the prebuilt BSA agent action IPs to add your own business logic and data validation.
- **[Sample JSON Configuration for Banking Service Assistance Topics](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topics_json_cnfg.htm&release=264.0.0&type=5)**  
    Here’re the prebuilt JSON configurations for different subagents in Topic\_Config Integration Procedure. The JSON configurations for specific service process subagents are identical across Banking Service Customer Assistance and Banking Service Employee Assistance.