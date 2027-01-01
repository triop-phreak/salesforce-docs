---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f7250afcf630d5533dac359a6093abdee436f48d238a2f7a5f1de498b08ab6f
title: Modify Virtual Machine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_it_cloud_mdfy_vm.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_it_cloud_mdfy_vm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b4ea87289aad708b9b652d4d5471f7123e46c403feaa79013e1777d42360225
description: Deploy this template to provide employees with a standardized way to make requests for modifying a virtual machine.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Modify Virtual Machine

Deploy this template to provide employees with a standardized way to make requests for modifying a virtual machine.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Location: The Azure region where the virtual machine is located.
- Virtual Machine Name: The name of the virtual machine to be modified.
- New VM Size: The new size to which the virtual machine should be updated.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

## Integration

This template uses a preconfigured integration with Microsoft Azure in the fulfillment flow. To use this integration, ensure your Microsoft Azure credentials are configured. To learn more about this third-party connector, see [Microsoft Azure Connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_microsoft_azure.htm&type=5&language=en_US).