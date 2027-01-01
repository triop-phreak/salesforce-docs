---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 058d3f26fc8a847b159386486c0a5a47a9608cf125372490fb8c4d4ff515888e
title: Report a Security Vulnerability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_sec_rpt_vuln.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_sec_rpt_vuln.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46c3ce8c9a2de0ebaeec93d4637cdd6a17ff08b24bebf8ed672fa83b3d7cf0a2
description: Deploy this template to provide employees with a standardized way to report security vulnerabilities.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Report a Security Vulnerability

Deploy this template to provide employees with a standardized way to report security vulnerabilities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Vulnerability Details: A detailed description of the reported security vulnerability.
- Issue Occurrence Date and Time: The date and time when the employee first identified the security issue or when the issue occurred.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note The flow performs an initial threat assessment and classifies the severity of the reported vulnerability.

## Integration

This template uses preconfigured integrations with vulnerability management and security operations systems in the fulfillment flow. Use Flow Builder to configure these integrations to match how your organization assesses and remediates vulnerabilities.