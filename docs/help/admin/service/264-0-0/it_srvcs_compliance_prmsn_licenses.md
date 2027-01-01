---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5a8ec8e2f73a2c29f1a895de1608cec14542421657ba252f1d7f6a272dbf794
title: Permission Set Licenses for IT Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_compliance_prmsn_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_compliance_prmsn_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 962dcfee8e2bc4c6163432960b493b48113ccc974d3ff9e5a19088ff9f7aeb5a
description: IT Compliance is delivered through add-ons that bundle the platform licenses, permission set licenses, and permission sets your team needs. Review the add-ons available to your org, then assign the right permission sets to your compliance admins, fulfillers, employees, and AI users.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Permission Set Licenses for IT Compliance

IT Compliance is delivered through add-ons that bundle the platform licenses, permission set licenses, and permission sets your team needs. Review the add-ons available to your org, then assign the right permission sets to your compliance admins, fulfillers, employees, and AI users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

Assign these permission sets to your IT Compliance users based on their role. Each permission set grants the object, field, and feature access that the role needs to do its work. You can also create permission set groups in your org to bundle related permission sets and simplify assignment.

## Add-Ons for IT Compliance

Turn on the right combination of add-ons in your org to unlock the IT Compliance features your team needs.

IT Compliance Add-Ons   
| add-on | what's bundled | who needs it |
| --- | --- | --- |
| IT Service Management (Incident Management) add-on | Compliance Admin permission set license. Shared with Financial Services Cloud. | Compliance administrators who manage audits, risks, evidence, and policies. This bundling means ITSM customers already have what they need for compliance admins. |
| IT Compliance Employee add-on | IT Compliance platform license, IT Compliance Employee permission set license, and the IT Compliance Submitter and IT Compliance Acknowledger permission sets. | Employees who submit evidence, respond to audit requests, or acknowledge IT compliance policies. |
| AI Compliance add-on | AI Assist Compliance platform license and AI Compliance Admin permission set license. | Compliance administrators who use AI-powered features, such as AI-generated risk summaries. |
| IT Compliance Fulfiller user license | IT Compliance Fulfiller permission set. Provided as a standalone user license, independent of any add-on. | Users who fulfill evidence requests on behalf of the compliance program with read-mostly access to compliance records. |

## IT Compliance Permission Sets

IT Compliance Permission Sets  
| permission set name | what's included |
| --- | --- |
| Compliance Admin permission set | Primary access for compliance administrators to perform all activities in IT Compliance. Includes permissions to create and manage compliance audits, evidence requests, risks, controls, policies, and to verify evidence artifacts. Sourced from the Compliance Admin permission set license bundled with the IT Service Management add-on. |
| IT Compliance Fulfiller permission set | Read-mostly access for users who fulfill evidence requests on behalf of the compliance program. Includes permissions to view assigned evidence requests, create and submit evidence artifacts, and update the status of in-progress work. Sourced from the standalone IT Compliance Fulfiller user license. |
| IT Compliance Submitter permission set | Access for employees to submit evidence and respond to evidence requests through the Evidence Hub. Includes object-level permissions for evidence and audit records. Included in the IT Compliance Employee add-on. |
| IT Compliance Acknowledger permission set | Access for employees to view, read, and acknowledge IT compliance policies assigned to them. Includes object-level permissions for policy records. Included in the IT Compliance Employee add-on. |
| AI Compliance Admin permission set | Everything in Compliance Admin permission set plus access to AI-powered features for IT Compliance, such as AI-generated risk summaries and intelligent recommendations. Included in the AI Compliance add-on. |