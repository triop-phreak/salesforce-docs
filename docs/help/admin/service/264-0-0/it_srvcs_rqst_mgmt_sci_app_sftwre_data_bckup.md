---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 791a78b4526d32cd22a131d60de549261f380b9b0e6e6555a30210c762cbf28e
title: Request Data Backup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_app_sftwre_data_bckup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_app_sftwre_data_bckup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d594117a282d9d85951ff8be0f6c692ecd2f64fb668cf9ec81c7754fc9ae7752
description: Deploy this template to provide employees with a standardized way to request for data backups.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Data Backup

Deploy this template to provide employees with a standardized way to request for data backups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- File or Folder Details for Backup: A detailed description of the specific files, directories, or folders that require backup.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.