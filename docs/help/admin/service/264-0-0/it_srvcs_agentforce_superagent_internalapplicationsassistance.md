---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dec2c7813b10db6710168570af939538f1b3fe9de4d7d17c58e3f5668a533f6b
title: AI Agent for Internal Application Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_superagent_internalapplicationsassistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_superagent_internalapplicationsassistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d9ad5648515fbc626bd68d2990f132f47c2780063859f84be1409c3b68587a2
description: Internal Applications Assistance is a conversational specialized AI agent that helps employees troubleshoot proprietary and custom-built enterprise applications. Use this agent to diagnose application-specific issues, report performance degradation, resolve functional errors, and address access issues within internal business systems. This agent provides dedicated support for in-house applications.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# AI Agent for Internal Application Support

Internal Applications Assistance is a conversational specialized AI agent that helps employees troubleshoot proprietary and custom-built enterprise applications. Use this agent to diagnose application-specific issues, report performance degradation, resolve functional errors, and address access issues within internal business systems. This agent provides dedicated support for in-house applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Service Catalog Items

This specialized agent automatically uses these SCI templates to fulfill your request. You can configure additional service catalog item templates to support similar applications and request types.

- [Report Internal Application Issues](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_rpt_int_app_issues.htm&type=5&language=en_US)

## Agent Actions

These actions run automatically during your conversation with the specialized agent.

- [Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_answrplcyquestion.htm&type=5&language=en_US)
- [Get Eligible Service Catalog Items](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getelgblesrvcecatalogitems.htm&type=5&language=en_US)
- [Execute Service Catalog Item Flow](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_executeservicecatalogitemflow.htm&type=5&language=en_US)
- [Get Product Launch Card](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getproductlaunchcard.htm&type=5&language=en_US)
- [Create Incident For Employee](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_createincidentforemployee.htm&type=5&language=en_US)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

Reporting a bug in an internal expense tracking application

Scenario: Eric is unable to submit his expense report because the internal expense application shows an error message.

- Eric: The expense tracking app keeps giving me an error when I try to submit my report. It says "Invalid data format" but all my entries look correct.
- AI Agent: I can help investigate that error. To confirm before I proceed, which expense report are you trying to submit, and did you attach any receipts in PDF or image format?
- Eric: It's my March expense report, and I attached 5 receipts—all PDFs under 2MB each.
- AI Agent: I've created incident INC-009245 for the expense application team to investigate the "Invalid data format" error. Based on similar cases, this may be a date format issue in the latest app version. The development team reviews your report within 4 hours and apply a fix. You'll be notified when you can resubmit.