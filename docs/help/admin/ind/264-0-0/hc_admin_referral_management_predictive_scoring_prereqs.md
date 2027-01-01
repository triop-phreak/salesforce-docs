---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4c4a9dd34fd0bff2f6716b03efe9d509a5882479b93245e3018d3a744e21e7b
title: Prerequisites for Predictive Scoring for Referral Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_predictive_scoring_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe1852fa26665e1217b5120e20e1ddda95ef6b7b319a8cfe7f561e3d6b059a75
description: Before you set up predictive scoring, confirm that your org has the licenses, data, and permissions that each setup step requires.
products:
  - Health
release: "264"
---
# Prerequisites for Predictive Scoring for Referral Management

Before you set up predictive scoring, confirm that your org has the licenses, data, and permissions that each setup step requires.

## Org and Licensing

Each setup task requires specific entitlements.

 
| Setup Task | Required Entitlements |
| --- | --- |
| All tasks | Health Cloud in Enterprise, Performance, or Unlimited Edition, running in Lightning Experience. |
| Install the data kit | Data Cloud. Data Cloud is a separate entitlement from Health Cloud. It supplies the DMOs, data streams, and data kits. Your org also has at least one active data space. |
| Install the scoring template | Einstein Studio (Model Builder) on Data Cloud, and the Scoring Framework entitlement. The Scoring Framework entitlement is a permission set license. Depending on your release, the license can appear under another name, such as AI Accelerator. The AI capability in Data Cloud is turned on. |
| Turn on score writeback | Data Cloud and the Health Cloud Platform permission set license (`HealthCloudPlatformPsl`), assigned to the Data Cloud integration user. Copy Field Enrichment requires no additional SKU. |

Because the template is new, entitlement names can vary. To confirm the current entitlement names and provisioning for your org, contact your Salesforce account team.

## Data Readiness

When you install the template, it runs these readiness checks.

  
| Check | Requirement | Result if not met |
| --- | --- | --- |
| ClinicalServiceRequest DMO mapping | The DMO is mapped, and the `Id`, `ClinicalServiceRequestPriority`, and `ClinicalServiceRequestStartDate` fields are present. | The installation fails. |
| Record count | The DMO contains at least 400 records. | The installation fails. |
| Outcome mix | The records include both accepted and not-accepted requests. | The installation shows a warning and continues. |

A request counts as accepted when `IsAccepted` is true or when its `Status` is Active or Completed.

## User Permissions

 
| To Do This | You Must Have This |
| --- | --- |
| Open Data 360 Setup and deploy data kits | The System Administrator profile or the Data Cloud Architect permission set |
| Install and manage Scoring Framework templates | Customize Application, Modify All Data, and Scoring Framework Admin |