---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86495fdca5cdcd27cca7a92136ad9ff5073c218c38804ca04c50c3d404e06f43
title: Provide Service Reps with Immediate Case and Customer Context with Case Catch-Up & Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sra_ccui.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_ccui.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3aad185a3ee03615aab1cb7979d9a7a9bbccbbda86a6fd7a015076f975468fee
description: Instead of spending time catching up on case details, your service reps now get a 360-degree view of a customer and key case details directly within the Service Assistant component. When a rep opens a case record, Case Catch-Up & Insights displays AI-generated summaries of the case, associated account, customer sentiment, and case health score.
products:
  - Cross Cloud
release: "262"
---
# Provide Service Reps with Immediate Case and Customer Context with Case Catch-Up & Insights

Instead of spending time catching up on case details, your service reps now get a 360-degree view of a customer and key case details directly within the Service Assistant component. When a rep opens a case record, Case Catch-Up & Insights displays AI-generated summaries of the case, associated account, customer sentiment, and case health score.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Agentforce for Service or Agentforce 1 add-ons. This feature requires the Service Planner and Adaptive Experience add-ons.

**Feature Support:** This feature is supported in Service Assistant for Case.

**When:** This feature is available starting July 21, 2026.

**Who:**

- To set up Case Catch-Up & Insights, Salesforce admins need the Service Planner Builder and Prompt Template Manager permission sets.
- To use Case Catch-Up & Insights, service reps need the Service Planner User and Prompt Template User permission sets.
- The ServicePlanner User (agent user) doesn’t require any specific permissions to access this feature.

**Why:** Previously, service reps had to manually review the case details and associated account and contact details. Now, Service Assistant generates a unified card with customizable insights: Engagement Summary, Account Summary, Opening Sentiment, and Analytics. Service reps have critical case information in one place to help them gather context and start resolving an issue faster and more efficiently.

**How:** Case Catch-Up & Insights is available for setup without needing to complete the full Service Assistant setup, including creating a Service Assistant agent. The only Service Assistant-specific setup required to access Case Catch-Up & Insights is that you turn on Service Assistant for Case from the Service Assistant Setup page and add the Service Assistant component to the case record page. To enable Case Catch-Up & Insights, turn on Case Catch-Up & Insights from the Setup page and then turn on each insight you want to show to service reps. Afterward, go to Prompt Builder to activate the default prompt template for each insight you turned on. You can use the templates as is or configure them to your business requirements.

![Case Catch Up & Insights in the Service Assistant Component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_sra_ccui.png)

#### See Also

- [_Salesforce Help_: Case Catch-Up and Insights](https://help.salesforce.com/s/articleView?id=service.sp_ccui.htm&language=en_US)
- [_Salesforce Help_: Case Catch-Up and Insights Prompt Template Reference](https://help.salesforce.com/s/articleView?id=service.sp_ccui_pt.htm&language=en_US)
- [_Salesforce Help_: Set Up Case Catch-Up and Insights](https://help.salesforce.com/s/articleView?id=service.sp_ccui_setup.htm&language=en_US)