---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3acf8de5c7cfc5c5f7b2deed9d3bde2d72be872f46d3cf071c173b1c659fc3c
title: Request DNS Record Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_dns_rcrd_crtn.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_dns_rcrd_crtn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20d1989bed72a8ebd0c8ee37ee4ed3039abff942eb0a1fe6239a68fe8740746b
description: Deploy this template to provide employees with a standardized way to request the creation of a new DNS record.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request DNS Record Creation

Deploy this template to provide employees with a standardized way to request the creation of a new DNS record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Record Name: The name of the Domain Name System (DNS) record.
- DNS Zone: The authorized DNS zone for the record.
- Record Type: The specific type of DNS record.
- TTL: The time-to-live (TTL) value for the DNS record.
- Record Address: The IP address or target value for the DNS record.
- Comments: Additional context or justification for the DNS record request.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note After manager approval, the flow creates the requested DNS record in Infoblox.This template uses a preconfigured integration with Infoblox.

## Integration

This template uses a preconfigured integration with Infoblox in the fulfillment flow. To use this integration, configure your Infoblox credentials. To learn more about this third-party connector, see [Infoblox Connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_infoblox.htm&type=5&language=en_US).