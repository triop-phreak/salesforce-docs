---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11e8eb09a016c181e3b87b707d2f22561a2b92e4a8954d2c0b60a7309e161893
title: Report Hardware Issue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_hrdwre_report_hw_issue.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_report_hw_issue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc0089e609185eb54130691a259643ccd7d9def2ddec293436ecd46b7bad71e4
description: Deploy this template to provide employees with a standardized way to report technical issues with their assigned equipment, such as a malfunctioning laptop or a broken monitor.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Report Hardware Issue

Deploy this template to provide employees with a standardized way to report technical issues with their assigned equipment, such as a malfunctioning laptop or a broken monitor.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates an incident record that captures essential issue details and urgency and impact values for efficient troubleshooting. Review what's included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Assigned Device: The impacted device, such as a laptop or mobile phone.
- Issue Details: A detailed explanation of the problem or symptoms.
- Urgency: The employee's assessment of how quickly a resolution is required.
- Impact: The extent to which the issue hinders the employee's ability to work.

## Incident Resolution

This service process routes the incident to the IT support queue for manual troubleshooting and resolution.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.