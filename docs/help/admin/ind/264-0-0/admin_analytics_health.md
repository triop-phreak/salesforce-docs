---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78736d8af3e27abba0c114f78682d2a203923146875b7541f8a6efd3ad190eb4
title: Analytics for Healthcare (Managed Package Feature)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_analytics_health.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_analytics_health.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de2c0596605081c1f16a20bb4f8c2267f120b6f14798d33abfb456472efa861d
description: Analytics for Healthcare enables care coordinators, utilization managers, and referral managers to gain critical insights and visualize key metrics about their patient populations.
products:
  - Health
release: "264"
---
# Analytics for Healthcare (Managed Package Feature)

Analytics for Healthcare enables care coordinators, utilization managers, and referral managers to gain critical insights and visualize key metrics about their patient populations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra charge in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> editions that have Health Cloud enabled.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Analytics for Healthcare is only for Salesforce Health Cloud users. It requires that you have the CRM Analytics for Health Cloud add-on license and that you’ve deployed the Health Cloud data model.

Create an app from the Analytics for Healthcare template to give payers and providers actionable insights to drive intelligent patient engagement. Care coordinators can use the app’s visualizations of key Health Cloud metrics to improve care effectiveness and efficiency.

The app helps care coordinators prevent avoidable admissions by detecting patients who aren’t adhering to their care plans. Coordinators can segment patients by age, risk, and barriers to identify people who are at risk and help improve their health outcomes. App dashboards also provide insight into the care request authorization process to help payers decrease cycle time and improve approvals and net promoter score (NPS). Dashboards for provider referral coordinators help uncover referral sources, identify under-performing sources, and improve patient conversions.

App creation is easy. Analytics for Healthcare runs a compatibility check against your Salesforce org to ensure that it includes all the data to create the app’s datasets and dashboards. If your org doesn’t have the required data, error messages tell you what you must add before creating the app.

After the compatibility check determines that your org is ready, you have two options:

- Quickly create the app using standard, default settings determined by Analytics for Healthcare during the compatibility check.
- Use the custom settings to choose only the use cases you and others on your team want to view data for.

After you create the app, use its prebuilt dashboards to explore Health Cloud data from any device that supports CRM Analytics.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)

Tip Follow the steps in the order shown to deploy Analytics for Healthcare.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Salesforce Health Cloud includes access to the CRM Analytics for Manufacturing app. Analytics for Manufacturing enables demand planners and account managers at medical device manufacturers to visualize all aspects of their business. Insights based on your data help you grow the business and simplify sales operations. Use its dashboard visualizations to stay on top of your sales agreements, orders, and contracts. And identify products that sell the most and the least, and analyze the impact of volume on pricing and revenue.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Salesforce Health Cloud includes access to a subset of the Analytics for Emergency Response Management app. Identify the hotspots in which requests for emergency intakes are increasing so that you can allocate resources quickly. Track intake individuals needing attention and identify patient statuses.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note To use Analytics in Health Cloud without the Health Cloud managed package, see [Set Up the Enhanced Analytics for Healthcare App](https://help.salesforce.com/s/articleView?id=ind.admin_crma_enhanced_healthcare_app.htm&release=264.0.0&type=5 "Streamline the care request and care management processes for your providers, payers, and care managers with the Enhanced Analytics for Healthcare app.")

1. **[Get Your Org Ready to Create the Analytics for Healthcare App](https://help.salesforce.com/s/articleView?id=ind.admin_analytics_health_get_data_ready.htm&release=264.0.0&type=5)**  
    Your Salesforce org and its data must meet specific requirements before you can create Analytics for Healthcare.
2. **[Assign Permission Sets for Analytics for Healthcare](https://help.salesforce.com/s/articleView?id=ind.admin_analytics_health_permset_admin.htm&release=264.0.0&type=5)**  
    Assign permission sets to give the right users access to Analytics for Healthcare.
3. **[Set Field-Level Security to Enable Creation of the Analytics for Healthcare App](https://help.salesforce.com/s/articleView?id=ind.admin_analytics_health_field_security.htm&release=264.0.0&type=5)**  
    Before creating the Analytics for Healthcare app, make sure the Analytics Integration User has access to all fields used in the app.
4. **[Create and Share an App from the Analytics for Healthcare Template](https://help.salesforce.com/s/articleView?id=ind.admin_analytics_health_create_share.htm&release=264.0.0&type=5)**  
    The Analytics for Healthcare template makes it easy to create the analytics app you need and share it with your users.
5. **[Schedule the Data Sync and Dataflow for Analytics for Healthcare](https://help.salesforce.com/s/articleView?id=ind.admin_analytics_health_schedule_dataflow.htm&release=264.0.0&type=5)**  
    When you create Analytics for Healthcare, the creation process includes a data sync and a dataflow that imports the latest data to CRM Analytics. Schedule the app to refresh every day to ensure that your app uses up-to-date data.
6. **[Embed Analytics for Healthcare Dashboards in Lightning Pages](https://help.salesforce.com/s/articleView?id=ind.admin_analytics_health_embed_dashboards.htm&release=264.0.0&type=5)**  
    Analytics for Healthcare includes dashboards intended for embedding and access in Lightning Experience pages.
7. **[Understand Analytics for Healthcare Limitations](https://help.salesforce.com/s/articleView?id=ind.admin_analytics_health_limitations.htm&release=264.0.0&type=5)**  
    Analytics for Healthcare provides access to CRM Analytics capabilities and features.