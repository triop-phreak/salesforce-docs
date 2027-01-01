---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 024cf8bb915d2fe475b2d28357867189346af540f55d3c2aceb79021daf9316a
title: Prerequisites for IT Compliance Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_compliance_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_compliance_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a775fefa5972f58fc96304bb962a5974843c184acb7011d76511ba307414f5a3
description: Before you enable IT Compliance features in Salesforce Go, make sure your org has the required licenses, platform features, and integrations turned on. Review these prerequisites to avoid setup errors and ensure your compliance team has access to every feature they need.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Prerequisites for IT Compliance Features

Before you enable IT Compliance features in Salesforce Go, make sure your org has the required licenses, platform features, and integrations turned on. Review these prerequisites to avoid setup errors and ensure your compliance team has access to every feature they need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

Some prerequisites are required for the core compliance workflows; others are required only if you turn on specific capabilities such as AI, external file storage, or in-Word policy authoring.

For the complete breakdown of what each add-on includes and which permission sets are bundled, see [Permission Set Licenses for IT Compliance](https://help.salesforce.com/s/articleView?id=service.it_srvcs_compliance_prmsn_licenses.htm&release=264.0.0&type=5 "IT Compliance is delivered through add-ons that bundle the platform licenses, permission set licenses, and permission sets your team needs. Review the add-ons available to your org, then assign the right permission sets to your compliance admins, fulfillers, employees, and AI users.").

## Required Platform Features

IT Compliance builds on standard Salesforce platform capabilities. Turn on these features in your org before configuring the corresponding IT Compliance workflow.

 
| feature | used by |
| --- | --- |
| [Salesforce Files](https://help.salesforce.com/s/articleView?id=experience.collab_files_overview.htm&type=5&language=en_US) | Stores files attached to evidence artifacts. Files attached during artifact submission live in Salesforce Files and lock when the artifact is verified. |
| [Salesforce Surveys](https://help.salesforce.com/s/articleView?id=xcloud.concept_salesforce_surveys.htm&type=5&language=en_US) | Powers stakeholder feedback collection during risk evaluations. Required for the formal risk evaluation workflow where compliance managers send structured surveys to IT and business stakeholders. |
| [Action Plans](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans.htm&type=5&language=en_US) | Provides the framework for remediation action plans based on action plan templates. |
| [Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.get_started_with_business_rules_engine.htm&type=5&language=en_US) | Calculates risk scores for inherent and residual risk and powers configurable scoring logic. Factors in control effectiveness to determine residual risk. |
| [Stage Management](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_stage_management.htm&type=5&language=en_US) | Defines stages and step-level criteria for compliance evidence requests and evidence artifacts so records move through your workflow in a controlled way. |
| [SLA Management](https://help.salesforce.com/s/articleView?id=service.entitlements_parent_admin.htm&type=5&language=en_US) | Tracks due dates on evidence requests, escalates at-risk requests, and reports on compliance to your internal SLAs. |
| [Notifications](https://help.salesforce.com/s/articleView?id=platform.notif_builder.htm&type=5&language=en_US) | Sends evidence and audit notifications to fulfillers, reviewers, and admins across email, in-app, Slack, and Microsoft Teams channels. |

## Optional Integrations

Turn on these integrations only if your compliance program uses the corresponding workflow.

Optional Integrations  
| integration | when to turn it on |
| --- | --- |
| [Salesforce Compliance Connector for Microsoft Word](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmpl_policy_o365_guided_setup.htm&release=264.0.0&type=5 "Configure the link between Salesforce, Microsoft Azure, and SharePoint to enable policy authoring in Microsoft Word. This guided setup serializes the setup process so you can enable everything sequentially, from credentials to external document storage without any errors.") | If policy authors draft and review compliance policies directly in Microsoft Word with bi-directional sync to Salesforce. |
| [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_plan_implement.htm&type=5&language=en_US) | If your team uses AI-assisted policy drafting, AI clause extraction during policy import, or AI-generated risk summaries. Required when the AI Compliance add-on is in use. |
| [Files Connect](https://help.salesforce.com/s/articleView?id=experience.collab_admin_files_connect.htm&type=5&language=en_US) | If fulfillers attach evidence artifacts from external storage such as Google Drive, OneDrive, or SharePoint instead of uploading files directly. |
| [Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud.htm&type=5&language=en_US) | If you plan to report on compliance data through Data Cloud or unify compliance records with data from other systems using the Compliance Data Model Objects. |
| [Employee Portal (Experience Cloud site)](https://help.salesforce.com/s/articleView?id=service.it_srvcs_portal_creation.htm&type=5&language=en_US) | If employees read and acknowledge policies or respond to evidence requests through the Employee Services Portal. |
| [Actionable Relationship Center](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_overview.htm&type=5&language=en_US) | If your team needs visual risk graphs that show how risks, controls, policies, and assets relate to each other. |
| [Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_cds_admin_overview.htm&type=5&language=en_US) | If your org requires granular, participant-level sharing for sensitive compliance records such as risks, controls, policies, regulations, and business operations processes. |