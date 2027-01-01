---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9715648f5dcd570fd27b4a4c6640235b4192a87532e1295ee21c2db9ee577caf
title: AI Agent for Network Issue Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_superagent_networkingassistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_superagent_networkingassistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6154e31d644654eb9bf9a5511a0b85cd143c6cb51c7001f4ab2f979bdee60b6d
description: Networking Assistance is a conversational specialized AI agent that helps employees troubleshoot network connectivity and manage access to network resources. Use this agent to diagnose network issues, facilitate VPN access requests, manage permissions for internal infrastructure, and resolve connectivity problems. This agent focuses exclusively on network-related support.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# AI Agent for Network Issue Resolution

Networking Assistance is a conversational specialized AI agent that helps employees troubleshoot network connectivity and manage access to network resources. Use this agent to diagnose network issues, facilitate VPN access requests, manage permissions for internal infrastructure, and resolve connectivity problems. This agent focuses exclusively on network-related support.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Service Catalog Items

This specialized agent automatically uses these SCI templates to fulfill your request. You can configure additional service catalog item templates to support similar applications and request types.

- [Request DNS Record Creation](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_dns_rcrd_crtn.htm&type=5&language=en_US)
- [Request to Allowlist IP or Website](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_app_sftwre_allwlst_ip.htm&type=5&language=en_US)
- [Report Network Issue](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_app_sftwre_ntwrk_issue.htm&type=5&language=en_US)
- [Request VPN Access](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_app_sftwre_vpn.htm&type=5&language=en_US)

## Agent Actions

These actions run automatically during your conversation with the specialized agent.

- [Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_answrplcyquestion.htm&type=5&language=en_US)
- [Get Eligible Service Catalog Items](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getelgblesrvcecatalogitems.htm&type=5&language=en_US)
- [Execute Service Catalog Item Flow](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_executeservicecatalogitemflow.htm&type=5&language=en_US)
- [Get Product Launch Card](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getproductlaunchcard.htm&type=5&language=en_US)
- [Create Incident For Employee](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_createincidentforemployee.htm&type=5&language=en_US)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

Requesting VPN access for remote work

Scenario: New employee Olivia needs VPN access to connect to corporate systems from home.

- Olivia: I need VPN access set up so I can work from home. How do I get that?
- AI Agent: I can help you get VPN access. To confirm before I proceed, have you completed your security awareness training and set up multi-factor authentication?
- Olivia: Yes, I completed both yesterday.
- AI Agent: Your VPN access request has been approved and your account has been provisioned. Download the Cisco AnyConnect client from the software portal, and use your corporate credentials plus MFA to connect. You'll receive an email with detailed setup instructions and the VPN server address within 15 minutes.