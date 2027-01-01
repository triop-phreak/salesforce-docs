---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2bc3c137ee70fe36eb36a98c64c97255b54c0f0f5d8574f8c1a3fa8a76b12ac
title: Jump Start Your Personalization Journey with a Preconfigured Recommender Use Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_persnl_preconfig_use_case_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_persnl_preconfig_use_case_setup.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93e0ed181131826fe53e735ab70b3373a3402193c6f208b47cc0f8535c30fc10
description: Intended for new Salesforce Personalization customers, this set up option creates and deploys all assets, including a profile data graph, to support a recommender-based Personalization use case. Creating and deploying a use case requires that no profile data graphs exist in the data space that you plan to deploy the use case to.
products:
  - Cross Cloud
release: "262"
---
# Jump Start Your Personalization Journey with a Preconfigured Recommender Use Case

Intended for new Salesforce Personalization customers, this set up option creates and deploys all assets, including a profile data graph, to support a recommender-based Personalization use case. Creating and deploying a use case requires that no profile data graphs exist in the data space that you plan to deploy the use case to.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Unlimited, and Developer editions with the Salesforce Personalization add-on.

**How:** From Personalization Setup, you select a data space and use case to create all necessary assets for deployment. These assets are listed for review and include a fully mapped profile data graph, item data graph, recommender, content schema, any required calculated insights, and so on. The process automatically reviews all use case requirements and flags any missing objects or unmapped fields. After you update or correct any flagged issues, click **Deploy** for Salesforce Personalization to deploy the use case and all of its assets.