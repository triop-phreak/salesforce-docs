---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff4185cf37ef797b1cc2e9d5b97d714208c238212c595826fc453829293a8a1d
title: AI Agent for API Key Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_superagent_apikeyassistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_superagent_apikeyassistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 170cbd09839401179da5a763a7534b05b68ee905457e65e25181f8c098e5d206
description: API Key Assistance is a conversational specialized AI agent that helps employees securely manage API keys and authentication tokens. Use this agent to generate credentials for internal and external services, and run scheduled or as-needed key rotations. This agent ensures secure provisioning and minimizes credential exposure.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# AI Agent for API Key Management

API Key Assistance is a conversational specialized AI agent that helps employees securely manage API keys and authentication tokens. Use this agent to generate credentials for internal and external services, and run scheduled or as-needed key rotations. This agent ensures secure provisioning and minimizes credential exposure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Unlimited and Enterprise editions with AI Agent for Employees add-on.</td></tr></tbody></table>

## Service Catalog Items

This specialized agent automatically uses these SCI templates to fulfill your request. You can configure additional service catalog item templates to support similar applications and request types.

- [Request Token Rotation](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_terfrm_tkn_rotn.htm&type=5&language=en_US)
- [Request Terraform Access Token](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_terfrm_tkn_rotn.htm&type=5&language=en_US)

## Agent Actions

These actions run automatically during your conversation with the specialized agent.

- [Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_answrplcyquestion.htm&type=5&language=en_US)
- [Get Eligible Service Catalog Items](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getelgblesrvcecatalogitems.htm&type=5&language=en_US)
- [Execute Service Catalog Item Flow](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_executeservicecatalogitemflow.htm&type=5&language=en_US)
- [Get Product Launch Card](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getproductlaunchcard.htm&type=5&language=en_US)
- [Create Incident For Employee](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_createincidentforemployee.htm&type=5&language=en_US)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

Rotating an API key for a service integration

Scenario: Maria must rotate an expired API key for a third-party integration with her development environment.

- Maria: I must rotate the API key for our payment gateway integration. The current key expires tomorrow.
- AI Agent: I can help you rotate that API key. To confirm before I proceed, which environment is this for—production, staging, or development?
- Maria: It's for the staging environment.
- AI Agent: Your new API key for the payment gateway integration in staging is generated and the old key is revoked. The new key has been sent to your registered email. Make sure to update your application configuration within 24 hours.