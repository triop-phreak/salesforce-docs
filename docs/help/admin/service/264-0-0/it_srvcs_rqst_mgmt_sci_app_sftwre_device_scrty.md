---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ce49c4546e93f6225892394bd0e7e8dc47fa3971aae18408802eeddd4bd2610
title: Report Device Security Incident
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_app_sftwre_device_scrty.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_app_sftwre_device_scrty.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffe6cc08f31948e434b58a39947ba1a9b219763e1e10efd453571b2dd0bad55b
description: Deploy this template to provide employees with a standardized way for reporting device security incidents involving a company device.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Report Device Security Incident

Deploy this template to provide employees with a standardized way for reporting device security incidents involving a company device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates an incident record that captures essential issue details and urgency and impact values for efficient troubleshooting. Review what's included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Incident Date: The specific date when the security incident or suspicious activity occurred.
- Incident Details: A description of the security event, including any unusual behavior, suspicious emails, or unauthorized access attempts observed.
- Impacted Device: The specific company-assigned hardware or system that was affected by the security incident.
- Urgency: The employee's assessment of how quickly a resolution is required.
- Impact: The extent to which the issue hinders the employee's ability to work.

## Incident Resolution

This service process routes the incident to the IT support queue for manual troubleshooting and resolution.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.