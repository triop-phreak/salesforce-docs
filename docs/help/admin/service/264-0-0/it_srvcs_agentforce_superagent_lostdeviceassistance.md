---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a34fb0d0b2c37cb4b3c1880a983c7838172b67d0b19d0f6813da34f35efe4956
title: AI Agent for Lost Device Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_superagent_lostdeviceassistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_superagent_lostdeviceassistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7de8865acb73f4c5749316d1afc95cda50e563641e10e0a7b1a39447b60954e0
description: Lost Device Assistance is a conversational specialized AI agent that helps employees protect corporate data on lost or stolen devices. Use this agent to report missing equipment, execute immediate device locking, perform remote factory resets, and prevent unauthorized data access. This agent manages emergency security protocols for lost hardware.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# AI Agent for Lost Device Resolution

Lost Device Assistance is a conversational specialized AI agent that helps employees protect corporate data on lost or stolen devices. Use this agent to report missing equipment, execute immediate device locking, perform remote factory resets, and prevent unauthorized data access. This agent manages emergency security protocols for lost hardware.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Service Catalog Items

This specialized agent automatically uses these SCI templates to fulfill your request. You can configure additional service catalog item templates to support similar applications and request types.

- [Request Remote Device Wipe](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_rmt_dvce_wipe.htm&type=5&language=en_US)
- [Report a Lost Device](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_lost_device.htm&type=5&language=en_US)

## Agent Actions

These actions run automatically during your conversation with the specialized agent.

- [Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_answrplcyquestion.htm&type=5&language=en_US)
- [Get Eligible Service Catalog Items](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getelgblesrvcecatalogitems.htm&type=5&language=en_US)
- [Execute Service Catalog Item Flow](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_executeservicecatalogitemflow.htm&type=5&language=en_US)
- [Get Product Launch Card](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getproductlaunchcard.htm&type=5&language=en_US)
- [Create Incident For Employee](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_createincidentforemployee.htm&type=5&language=en_US)
- Get Current Assigned Asset Details

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

Reporting a lost laptop

Scenario: Jessica realizes her company laptop was stolen from her car overnight.

- Jessica: My company laptop was stolen from my car last night. I need to lock it immediately.
- AI Agent: I understand the urgency. I can help secure your device. To confirm before I proceed, is your laptop asset tag LT-5829, and do you want me to remotely lock it or completely wipe all data?
- Jessica: Yes, that's my laptop. Lock it first, and if we can't recover it, then wipe it.
- AI Agent: Your laptop LT-5829 has been remotely locked and will require your admin credentials plus a recovery code to unlock. A security incident INC-008847 has been created. If the laptop isn't recovered within 48 hours, we'll proceed with a remote factory reset. The security team has also been notified to monitor for any unauthorized access attempts.