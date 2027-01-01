---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23c62285cac53fabb54525d059994631cdeb60b4e6b7603abd6e7e3dfd1abf44
title: "Guided Experience Example: Fire Safety Inspection"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_example_fire_safety_inspection.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_example_fire_safety_inspection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f09356fde085ee1929676640fd5ccc5dfa97601150ad859a48a93d180816e7a8
description: See how a fire safety inspection of a licensed business breaks down into stages, steps, and tasks, so you can plan your own guided experience for Workforce Scheduling.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Guided Experience Example: Fire Safety Inspection

See how a fire safety inspection of a licensed business breaks down into stages, steps, and tasks, so you can plan your own guided experience for Workforce Scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

In this example, a fire inspector completes an annual fire safety inspection of a business that holds a business license. The job covers everything the inspector does, from reviewing the license before the visit to wrapping up on site.

The job has five stages: Pre-Visit Review, Arrival & Safety, On-Site Inspection, Findings, and Wrap Up. The inspector completes the stages in order. In the Findings stage, the inspector completes an optional corrective actions form when items are noncompliant.

Stages, Steps, and Tasks in the Fire Safety Inspection   
| Stage | Steps | What the Inspector Does |
| --- | --- | --- |
| Pre-Visit Review | Review License and History | Review the business license details, prior violations, prior inspection reports, and the inspection site. |
| Arrival & Safety | Check In | Confirm the person in charge. |
| On-Site Inspection | Sprinkler System; Alarm and Detection; Portable Extinguishers (any order) | Complete the checklist for each system. |
| Findings | Record Findings | Record findings and, when items are noncompliant, complete the optional corrective actions form. |
| Wrap Up | Acknowledgment | Record the name of the person in charge who acknowledges the inspection. |

In the On-Site Inspection stage, the inspector can complete the steps in any order. The inspector can start with the Sprinkler System step or go to Alarm and Detection first, depending on what works best on site. In the Portable Extinguishers step, a sample task is to check the pressure on each portable extinguisher. In this example, that task is a question on the step's inspection checklist, a Data Capture form.

In this example, the prior inspection reports are files. Files aren't available offline, so the inspector reviews them with a network connection. Violations are created after the device syncs and the responses are processed. Notices of violation are issued in the back office.

#### See Also

- [Regulatory Compliance and Automated Violations](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_regulatory_compliance.htm&release=264.0.0&type=5 "For regulatory inspections, Data Capture forms check work against regulatory codes, capture a compliance status for each question, and generate Regulatory Code Violation records automatically when a response is noncompliant.")