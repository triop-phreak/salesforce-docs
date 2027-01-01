---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49be7aa679ad1d9fddf084411504f9ee4d01780adcef3c095bf4ecd485f81153
title: Predefined SLA Policies for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_predefined_sla_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_predefined_sla_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef958d8744a2a952da9659a171364f7cc041d57ad8b4c339986ca65567597817
description: Predefined service-level agreement (SLA) policies for incidents, problems, and change requests are included with IT services to facilitate your service management processes. These policies streamline your setup, ensuring consistent service levels without the need for extensive configuration from scratch.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Predefined SLA Policies for IT Services

Predefined service-level agreement (SLA) policies for incidents, problems, and change requests are included with IT services to facilitate your service management processes. These policies streamline your setup, ensuring consistent service levels without the need for extensive configuration from scratch.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

- **[SLA Policy for Incident for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_incident_sla.htm&release=264.0.0&type=5)**  
    The Standard Support for Incidents SLA policy applies to incident records during business hours, governed by the Incident entitlement. This policy takes effect when the incident record is created and ends when the record status reaches Resolved, Completed, or Closed. The policy includes several key milestones based on the incident's priority.
- **[SLA Policy for Problem for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_problem_sla.htm&release=264.0.0&type=5)**  
    The Standard Support for Problem SLA policy is linked to standard Problems entitlement and applies to problem records under default business hours, starting upon record creation. The policy primarily focuses on the Root Cause Completion Time milestone, with different targets based on the problem's priority.
- **[SLA Policy for Change Request for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_change_request_sla.htm&release=264.0.0&type=5)**  
    The Standard Support for Change Request SLA policy applies to change request records during default business hours, governed by the Change Requests entitlement. This policy takes effect upon change request record creation. The primary focus of this policy is the Acknowledging Change milestone.