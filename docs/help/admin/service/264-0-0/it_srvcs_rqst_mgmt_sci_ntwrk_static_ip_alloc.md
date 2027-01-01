---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f910ea7a0306916699f27bd7c5d808cdcf48f5089ff7c900e1884241a2dbc713
title: Request Static IP Allocation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_static_ip_alloc.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_static_ip_alloc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04dff7840e122b9fb93d93dca958bb65e18411b1c192e84374de3cb3d40c3af5
description: Deploy this template to provide employees with a standardized way to request a static IP address.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Static IP Allocation

Deploy this template to provide employees with a standardized way to request a static IP address.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Network or VLAN: The network or VLAN designation for the allocation.
- IP Address: The IP address to be allocated to the device.
- Hostname: The hostname of the device.
- MAC Address: The MAC address of the device.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note The fulfillment flow routes the request for manager approval and, after approval, creates the fixed IP address in Infoblox.

## Integration

This template uses a preconfigured integration with Infoblox. The integration retrieves network and VLAN lists during intake and creates the fixed address during fulfillment. To use this integration, configure your Infoblox credentials. To learn more about this third-party connector, see [Infoblox Connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_infoblox.htm&type=5&language=en_US).