---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b61ffb2ad046de0cdb3dd42acddac35be4c7088154b757e0ea7093af1b344a58
title: AI Agent for Device Return Processing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_superagent_devicereturnassistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_superagent_devicereturnassistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6011fe68875070606138c93a569cdd70c4bff91e2b7fcf2a59a3d90494e53edb
description: Device Return Assistance is a conversational specialized AI agent that helps employees coordinate the return of corporate hardware assets. Use this agent to create device return requests for hardware upgrades, repairs, or offboarding, verify asset details, and ensure proper equipment recovery. This agent streamlines the hardware return process.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# AI Agent for Device Return Processing

Device Return Assistance is a conversational specialized AI agent that helps employees coordinate the return of corporate hardware assets. Use this agent to create device return requests for hardware upgrades, repairs, or offboarding, verify asset details, and ensure proper equipment recovery. This agent streamlines the hardware return process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Service Catalog Items

This specialized agent automatically uses these SCI templates to fulfill your request. You can configure additional service catalog item templates to support similar applications and request types.

- [Request Device Return](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_retrn_dvc.htm&type=5&language=en_US)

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

Returning a laptop for hardware upgrade

Scenario: Tom is receiving a new laptop and needs to return his old one to IT.

- Tom: I'm getting a new laptop next week. What do I need to do to return my current one?
- AI Agent: I can help you create a device return request. To confirm before I proceed, is your current laptop asset tag LT-4782, and do you need a prepaid shipping label or will you drop it off at the IT desk?
- Tom: Yes, that's my laptop, and I'll drop it off at the IT desk.
- AI Agent: Your device return request has been created for laptop LT-4782. Please back up your personal files and bring the laptop with its charger to the IT desk on Floor 3 during business hours. Once received, your asset record will be updated and the device will be securely wiped.