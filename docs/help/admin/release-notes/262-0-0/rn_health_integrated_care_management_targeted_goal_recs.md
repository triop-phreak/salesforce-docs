---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f94d0df80f97f76be206b1894ad49dc7fde539e75db57e2aaefdd970e2cb4506
title: Personalize Care Plans Faster with Targeted Goal Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_health_integrated_care_management_targeted_goal_recs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_health_integrated_care_management_targeted_goal_recs.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5d80e5b60c0d6c11e415709ca7a6b55bb7614341c667425f3602f31c5d2bdfb
description: Build more targeted and personalized care plans by recommending only the goals that are relevant to a patient. When creating care plans from assessments and care plan templates, care managers can now choose from specific, individual goals instead of all the goals that are linked to the parent problem definition. This streamlined workflow reduces care plan clutter and helps care managers focus on delivering quality care.
products:
  - Cross Cloud
release: "262"
---
# Personalize Care Plans Faster with Targeted Goal Recommendations

Build more targeted and personalized care plans by recommending only the goals that are relevant to a patient. When creating care plans from assessments and care plan templates, care managers can now choose from specific, individual goals instead of all the goals that are linked to the parent problem definition. This streamlined workflow reduces care plan clutter and helps care managers focus on delivering quality care.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Health Cloud.

**When:** This change is available starting the week of May 25, 2026.

**Who:** This feature is available to users with the Health Cloud Foundation, Integrated Care Management, Care Plans Access, and Industries Assessment permission sets.

**How:** To recommend individual goals when care managers create care plans from assessments, add a Problem Goal Definition as a recommendation reference in an Assessment Question Response Recommendation record. To recommend individual goals when care managers create care plans from care plan templates, add a Problem Goal Definition as the problem definition in a Care Plan Template Problem record.

#### See Also

- [_Salesforce Help_: Map Responses to Recommendations](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_map_response_recommendations.htm&language=en_US)
- [_Salesforce Help_: Add Problems to a Care Plan Template](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_problem_templates.htm&language=en_US)