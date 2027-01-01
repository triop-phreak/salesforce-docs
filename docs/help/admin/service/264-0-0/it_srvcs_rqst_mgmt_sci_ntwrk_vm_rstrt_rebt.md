---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d49ae1070f720dc2626603252077edf4f846a14d421d877b056e75a5e6a9eb8d
title: Request Virtual Machine Restart or Reboot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_vm_rstrt_rebt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_vm_rstrt_rebt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5957a2179aad46cdedd4cd3dbc2075bdc4ae6908bda8acf766ffcd75d592d8ac
description: Deploy this template to provide employees with a standardized way to request a restart or reboot of a virtual machine.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Virtual Machine Restart or Reboot

Deploy this template to provide employees with a standardized way to request a restart or reboot of a virtual machine.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Resource Group Name: The name of the resource group containing the virtual machine.
- Virtual Machine Name: The name of the virtual machine that requires a restart or reboot.
- Restart Reason: The justification or reason for the virtual machine restart or reboot.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note After manager approval, the flow restarts the specified virtual machine.

## Integration

This template uses a preconfigured integration with Microsoft Azure in the fulfillment flow. To use this integration, configure your Microsoft Azure credentials. To learn more about this third-party connector, see [Azure Connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_microsoft_azure.htm&type=5&language=en_US).