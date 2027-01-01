---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aba652e4c387c0f4373b028d230501782962e56c616f38f7c21882c16c36062f
title: AI Agent for Password Manager Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_superagent_passwordmanagerassistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_superagent_passwordmanagerassistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d130e9b8907299654ec1ee6d7ca17f8225a18454d907de724a0bf06d38aa74bf
description: Password Manager Assistance is a conversational specialized AI agent that helps employees maintain corporate password manager vaults. Use this agent to update stored credentials, delete outdated or compromised entries, troubleshoot synchronization issues, and ensure vault hygiene. This agent supports password security and compliance.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# AI Agent for Password Manager Support

Password Manager Assistance is a conversational specialized AI agent that helps employees maintain corporate password manager vaults. Use this agent to update stored credentials, delete outdated or compromised entries, troubleshoot synchronization issues, and ensure vault hygiene. This agent supports password security and compliance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Service Catalog Items

This specialized agent automatically uses these SCI templates to fulfill your request. You can configure additional service catalog item templates to support similar applications and request types.

- [Request Credential Deletion from Password Manager](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_crdntl_dltn_pwd_mgr.htm&type=5&language=en_US)
- [Request Password Manager Password Update](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_pwd_mgr_pwd_updt.htm&type=5&language=en_US)

## Agent Actions

These actions run automatically during your conversation with the specialized agent.

- [Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_answrplcyquestion.htm&type=5&language=en_US)
- [Get Eligible Service Catalog Items](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getelgblesrvcecatalogitems.htm&type=5&language=en_US)
- [Execute Service Catalog Item Flow](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_executeservicecatalogitemflow.htm&type=5&language=en_US)
- [Get Product Launch Card](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getproductlaunchcard.htm&type=5&language=en_US)
- [Create Incident For Employee](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_createincidentforemployee.htm&type=5&language=en_US)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

Deleting compromised credentials from password vault

Scenario: IT Security notified Emma that one of her stored passwords was found in a data breach.

- Emma: Security told me one of my passwords in the password manager was compromised. Can you help me remove it?
- AI Agent: I can help you delete that compromised credential. To confirm before I proceed, which account or service is this password for?
- Emma: It's for the old Jenkins server that was decommissioned last month.
- AI Agent: The compromised credential entry for the Jenkins server has been deleted from your password vault. Since that server is decommissioned, no replacement password is needed. Your vault has been synchronized across all devices. For active services, remember to update passwords immediately after any suspected compromise.