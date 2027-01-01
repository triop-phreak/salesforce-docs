---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 302dc7ac9f220a2e91431a6d0b49dc6de1c2c9b7885d6d390ae1b24e4afb9a83
title: Standardize and Secure Grant Application Evaluation Stages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_grantmaking_evaluation_action_plan_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_grantmaking_evaluation_action_plan_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83f918429d75f4fed9422a29fc407f8b76b9dd7d9f33ab8ac57773eb4bfe88e4
description: Bring consistency and control to grant evaluation workflows. Create reusable Action Plan Templates to standardize multi-stage reviews, and enable Compliant Data Sharing to restrict reviewers to only the sections relevant to their expertise. Previously, application evaluations required manual reviews at every grant cycle, creating fragmented review experience that introduced delays and the risk of reviewer bias.
products:
  - Cross Cloud
release: "264"
---
# Standardize and Secure Grant Application Evaluation Stages

Bring consistency and control to grant evaluation workflows. Create reusable Action Plan Templates to standardize multi-stage reviews, and enable Compliant Data Sharing to restrict reviewers to only the sections relevant to their expertise. Previously, application evaluations required manual reviews at every grant cycle, creating fragmented review experience that introduced delays and the risk of reviewer bias.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions for Nonprofit Cloud and Agentforce Public Sector customers with Grantmaking.

**How:** To create an Action Plan Template for evaluations, from the App Launcher, find and select **Action Plan Templates**. Click **New**, select **Application Form Evaluation** as the target object, and then add evaluation sections as template items after you save the template.

![New Action Plan Template window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_264_grmk_evaluation_templates.png)

To enable granular section visibility, from Setup, in the Quick Find box, enter Compliant Data Sharing, and then enable it for the **Application Form Evaluation Section** entity.

![Object enablement settings with the Application Form Evaluation Section object highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_264_grmk_cds.png)

#### See Also

- [_Salesforce Help:_ Set Up Reusable Evaluation Workflows for Grant Applications (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ind.grmk_set_up_reusable_evaluation_workflows.htm&language=en_US)
- [_Salesforce Help:_ Control Reviewer Access to Evaluation Sections with Compliant Data Sharing (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ind.grmk_enable_cds_evaluation_sections.htm&language=en_US)