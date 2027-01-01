---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7588ca761379ad55c5c533f77f2078ac921d1021f83f68a4a5d5125a598c3be
title: Types of Controls in IT Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_controls_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_controls_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a875065f8ae60e76439e3f3be8c0a2649cae59eb515ebb5a81b111400397f62d
description: IT Compliance supports multiple control types depending on how they operate and how they're validated.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Types of Controls in IT Compliance

IT Compliance supports multiple control types depending on how they operate and how they're validated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Control Types Overview

Compliance controls fall into categories based on when they operate (before, during, or after a non-compliant activity) and how they're validated (automated, manual, or external). Use this table to understand which control type fits each compliance scenario and how to test each type.

  
| control type | description and validation | Example |
| --- | --- | --- |
| Validation Control | An automated control that runs as part of a validation procedure, checking compliance requirements in real-time as business processes execute. Executed automatically through validation procedures with test results recorded in Compliance Control Version Test Execution records. | A validation control attached to the Incident Close process verifies that every incident marked as Resolved has a root cause analysis documented before closure. If the analysis is missing, the control prevents closure and displays an error message to the incident owner. |
| Non-Validation Control | A manual or external control that operates outside of automated validation procedures. Evidence is logged through the Compliance Logging API or uploaded manually as evidence artifacts. | A quarterly manual review of production access logs to verify no unauthorized access occurred. The IT security team exports access logs, reviews them for anomalies, documents the findings in a report, and uploads the report as an evidence artifact linked to the non-validation control. |
| Preventive Control | A control that stops non-compliant activities before they occur. Tested by attempting to execute the non-compliant activity and verifying that the control blocks it. | A preventive control that blocks change requests from being approved unless they include a completed risk assessment. If a change owner attempts to submit a change without a risk assessment, the control prevents submission and displays a message: "Risk assessment is required for all production changes per Change Management Policy." |
| Detective Control | A control that identifies non-compliant activities after they occur. Tested by creating a non-compliant record and verifying that the control detects it. | A detective control that scans incident records daily for missing root cause analysis on incidents marked as Resolved. When the control detects a violation, it creates a Compliance Finding and notifies the incident owner and compliance team. |
| Corrective Control | A control that fixes non-compliant activities after they're detected. Tested by triggering a non-compliant scenario and verifying that the control corrects it. | A corrective control that automatically escalates incidents without root cause analysis to the compliance team seven days after resolution. The control detects the missing analysis, reassigns the incident to a compliance reviewer, and updates the incident status to Pending Compliance Review. |