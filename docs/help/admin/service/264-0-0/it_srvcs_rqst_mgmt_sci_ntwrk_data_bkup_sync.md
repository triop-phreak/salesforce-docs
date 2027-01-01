---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13a0642dcb3aa4136d97fbc338e96012ded8ad473ab4801e2679b37df02b40ea
title: Request Data Backup Synchronization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_data_bkup_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_data_bkup_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a38de39db5217331ec3639cbdbbe902d3386d227a0df680d959327d45be9d3fb
description: Deploy this template to provide employees with a standardized way to request the synchronization of data backups between source and destination locations.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Data Backup Synchronization

Deploy this template to provide employees with a standardized way to request the synchronization of data backups between source and destination locations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Source Location ARN: The Amazon Resource Name (ARN) of the source location for the backup.
- Destination Location ARN: The Amazon Resource Name (ARN) of the destination location for the backup.
- Backup Name: The name of the backup.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.