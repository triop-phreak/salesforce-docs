---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e70ab36c502aae25660068865139460acb353df90eb3e20ff88e845f463aad2
title: AI Agent for Vendor Employee Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_superagent_vendoremployeeassistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_superagent_vendoremployeeassistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c25a9405499756d3b32f46ec0e5368216a8e1660fd90e21a8e26ee25aece7b0d
description: Vendor Employee Assistance is a conversational specialized AI agent that helps employees manage external partner and contractor access. Use this agent to provision temporary accounts for vendors, enforce time-bound access durations, revoke contractor credentials, and ensure security compliance for third-party access. This agent manages the external partner lifecycle.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# AI Agent for Vendor Employee Management

Vendor Employee Assistance is a conversational specialized AI agent that helps employees manage external partner and contractor access. Use this agent to provision temporary accounts for vendors, enforce time-bound access durations, revoke contractor credentials, and ensure security compliance for third-party access. This agent manages the external partner lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Service Catalog Items

This specialized agent automatically uses these SCI templates to fulfill your request. You can configure additional service catalog item templates to support similar applications and request types.

- [Request Supplier Account](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_splr_acct.htm&type=5&language=en_US)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

Provisioning temporary access for a contractor

Scenario: Project Manager Rita needs to set up temporary system access for a contractor working on a 3-month project.

- Rita: I need to set up temporary access for contractor James Wilson. He'll be working with us for 3 months on the infrastructure upgrade project.
- AI Agent: I can create that contractor access. To confirm before I proceed, what systems does James need access to, and what is the exact end date for his contract?
- Rita: He needs access to AWS console and our internal documentation wiki. His contract ends on July 15, 2026.
- AI Agent: Temporary contractor access has been provisioned for James Wilson with access to AWS console (read-only) and the internal documentation wiki. The account is configured to automatically expire on July 15, 2026. Login credentials and security guidelines have been sent to the email address you provided. His access will be reviewed at 30-day intervals.