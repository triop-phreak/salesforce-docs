---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0882d5e28907e6973a2a3f53c3428d1129c91e14375eab47c976c8ebbf4f6f0a
title: Request Azure Virtual Machine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_azure_vm.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_azure_vm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a33de032706634a980442c1cfd2e6544a30f0e30cd36ff6c653c12c0b4456c5
description: Deploy this template to provide employees with a standardized way to request a development virtual machine.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Azure Virtual Machine

Deploy this template to provide employees with a standardized way to request a development virtual machine.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Azure Location: The Azure region where the service provisions the virtual machine.
- Virtual Machine Size: The compute capacity size for the virtual machine.
- Image Publisher: The publisher of the virtual machine image.
- Image Offer: The specific image offer from the selected publisher.
- Image SKU: The specific stock keeping unit (SKU) for the selected image offer.
- Virtual Machine Name: The unique name assigned to the virtual machine.
- Virtual Network: The name of the virtual network for virtual machine placement.
- Subnet: The specific subnet name within the virtual network.
- Network Interface Name: The name of the network interface associated with the virtual machine.
- Administrator Username: The username for the virtual machine administrator account.
- Administrator Password: The password for the virtual machine administrator account.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note After manager approval, the flow provisions the virtual machine in the specified cloud environment.

## Integration

This template uses a preconfigured integration with Microsoft Azure in the fulfillment flow. To use this integration, configure your Microsoft Azure credentials. To learn more about this third-party connector, see [Azure Connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_microsoft_azure.htm&type=5&language=en_US).