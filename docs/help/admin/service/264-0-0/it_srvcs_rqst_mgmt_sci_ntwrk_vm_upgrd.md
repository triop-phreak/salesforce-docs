---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03ef6f475080453271f553ac94d48e5078658c44bb7a37ab9688c194c49615cd
title: Request Virtual Machine Upgrade
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_vm_upgrd.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_vm_upgrd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fbe837782b05f0cb389884ce5ca7c5f38d277d39d9c3fa3a574f952e19cd2cd
description: Deploy this template to provide employees with a standardized way to request an upgrade to a virtual machine size.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Virtual Machine Upgrade

Deploy this template to provide employees with a standardized way to request an upgrade to a virtual machine size.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Resource Group Name: The name of the resource group associated with the virtual machine.
- Virtual Machine Name: The name of the virtual machine for the upgrade request.
- Target VM Size: The desired compute size for the virtual machine upgrade.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note After manager approval, the flow upgrades the virtual machine size.

## Integration

This template uses a preconfigured integration with Azure connector in the fulfillment flow. To use this integration, configure your connector credentials. To learn more about this third-party connector, see [Azure Connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_microsoft_azure.htm&type=5&language=en_US).