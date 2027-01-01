---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ded88a693b7c983081f76c9b024157a58fb7b3fac244d41059fe6cf5d2cf2cb
title: Provide Users with a Consistent Medical Insights Experience on Web and Mobile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_lsc_customer_engagement_medical_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_medical_insights.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95a43c83da20595f54b0b2400aaa624660923aabe16c03831a5a55f8d04e07db
description: Give sales reps faster access to contextual insights by enabling a Medical Insights feed tab in the Life Sciences Commercial web app through a custom UI, bringing the same structured view to both the platforms. Group related insights in a parent-child hierarchy in the Life Sciences Cloud Mobile app. Link goal assignments to a parent medical insight record and use the goal definition you created to populate goal definitions.
products:
  - Cross Cloud
release: "262"
---
# Provide Users with a Consistent Medical Insights Experience on Web and Mobile

Give sales reps faster access to contextual insights by enabling a Medical Insights feed tab in the Life Sciences Commercial web app through a custom UI, bringing the same structured view to both the platforms. Group related insights in a parent-child hierarchy in the Life Sciences Cloud Mobile app. Link goal assignments to a parent medical insight record and use the goal definition you created to populate goal definitions.

**Where:** This feature is available in:

- Lightning Experience in Enterprise and Unlimited editions with the Life Sciences Cloud license, the Life Sciences Cloud for Customer Engagement add-on license, the Agentforce for LifeSciences Cloud add-on license, and where the Life Sciences Cloud for Customer Engagement managed package is installed.
- Life Sciences Cloud Mobile app for iOS (iPad only).

**How:** In Insight Settings within the Admin Console, enable the custom tab and set the Medical Insights Feed tab as the default for the appropriate profile. Assign the Life Sciences Field Sales Representative or Life Sciences Field Medical permission set to users, and create an object metadata cache configuration for GoalAssignment and GoalDefinition. In the Medical Insight page layout, include the Child Medical Insight related list and generate the metadata cache.

#### See Also

- [_Salesforce Help_: Medical Insights](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_insights_overview.htm&language=en_US)