---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a23b6b44168dcd9c7bf0418078d67bfa6479f13c505f9ca5d1036a723aed854
title: Request Kubernetes Cluster Provisioning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_k8s_clstr_prvsn.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_k8s_clstr_prvsn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cb85a122a308714d6305985cd5f62d359f97ea375cf858336c36ced9f20ce1b
description: Deploy this template to provide employees with a standardized way to request the provisioning of a Kubernetes cluster.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Kubernetes Cluster Provisioning

Deploy this template to provide employees with a standardized way to request the provisioning of a Kubernetes cluster.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Cluster Name: The name of the Kubernetes cluster.
- Node Count: The number of nodes required for the cluster.
- Instance Size: The compute instance size used for the cluster nodes.
- Region: The geographic region for the cluster.
- Environment: The deployment environment for the cluster.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.