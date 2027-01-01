---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a4a98d89f78bdd0bf1f340686c9696ed4eb79b4c5f3b1cd415ab3d0dd5ad945
title: AI Agent for Hardware Request Fulfillment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_superagent_hardwarerequestassistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_superagent_hardwarerequestassistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a29da77d5b8ae1b4612d3f4a6e030e05dc66060810dcb19b715f1b665a59c24c
description: Hardware Request Assistance is a conversational specialized AI agent that helps employees request corporate hardware and peripherals. Use this agent to order equipment, request loaner devices, access hardware specifications and compatibility guides, and report hardware failures. This agent validates requests against corporate policy.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# AI Agent for Hardware Request Fulfillment

Hardware Request Assistance is a conversational specialized AI agent that helps employees request corporate hardware and peripherals. Use this agent to order equipment, request loaner devices, access hardware specifications and compatibility guides, and report hardware failures. This agent validates requests against corporate policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Service Catalog Items

This specialized agent automatically uses these SCI templates to fulfill your request. You can configure additional service catalog item templates to support similar applications and request types.

- [Request New Monitor](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_new_monitr.htm&type=5&language=en_US)
- [Request Device Return](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_retrn_dvc.htm&type=5&language=en_US)
- [Request Laptop Hardware Upgrade](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_hw_upgrade.htm&type=5&language=en_US)
- [Request Laptop Replacement](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_lptp_rplcmnt.htm&type=5&language=en_US)
- [Request Device Encryption Support](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_app_sftwre_dvc_encrptn.htm&type=5&language=en_US)
- [Enroll Device for MDM](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_app_sftwre_enroll_mdm.htm&type=5&language=en_US)
- [Report Printer Issue](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_printer_issue.htm&type=5&language=en_US)
- [Request Printer Supplies](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_fclts_printr_sppls.htm&type=5&language=en_US)
- [Report Hardware Issue](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_report_hw_issue.htm&type=5&language=en_US)
- [Request Projector or Display Support](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_prjctr_spprt.htm&type=5&language=en_US)
- [Request New Laptop](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_new_lptp.htm&type=5&language=en_US)
- [Request Peripheral Device](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_peripheral.htm&type=5&language=en_US)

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

Requesting a docking station for remote work

Scenario: Patricia is setting up a home office and needs a docking station for her company laptop.

- Patricia: I'm working from home full-time now and need a docking station with dual monitor support. Can I request one?
- AI Agent: I can help you request that docking station. To confirm before I proceed, do you need a USB-C or Thunderbolt dock, and how many USB ports do you require?
- Patricia: USB-C is fine, and I need at least 4 USB ports for my peripherals.
- AI Agent: Your docking station request has been submitted and approved. A USB-C dock with dual 4K display support and 6 USB ports will be shipped to your home address on file. Expect delivery within 3-5 business days, and you'll receive a tracking number via email.